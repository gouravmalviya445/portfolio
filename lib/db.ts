import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import type { Project } from "@/types";
import { SEED_PROJECTS } from "@/lib/constants";

const bundledDataDir = path.join(process.cwd(), "data");
const bundledDbPath = path.join(bundledDataDir, "portfolio.db");
const tmpDbPath = path.join(os.tmpdir(), "portfolio.db");

function resolveWritableDbPath(): { dbPath: string; isTemp: boolean } {
  // Prefer local data/portfolio.db when writable (local dev, VPS, Docker, Railway)
  try {
    fs.mkdirSync(bundledDataDir, { recursive: true });
    fs.accessSync(bundledDataDir, fs.constants.W_OK);
    return { dbPath: bundledDbPath, isTemp: false };
  } catch {
    // Serverless read-only filesystem (e.g. Vercel /var/task): use /tmp
    try {
      if (!fs.existsSync(tmpDbPath) && fs.existsSync(bundledDbPath)) {
        fs.copyFileSync(bundledDbPath, tmpDbPath);
      }
    } catch {
      // Ignore copy failure; DatabaseSync will create and seed /tmp/portfolio.db
    }
    return { dbPath: tmpDbPath, isTemp: true };
  }
}

interface ProjectRow {
  id: number;
  title: string;
  description: string;
  stack: string;
  features: string;
  image_url: string;
  code_links: string;
  live_url: string;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

declare global {
  var __portfolioDb: DatabaseSync | undefined;
}

export function getDb(): DatabaseSync {
  if (global.__portfolioDb) {
    return global.__portfolioDb;
  }

  const { dbPath, isTemp } = resolveWritableDbPath();
  const db = new DatabaseSync(dbPath);
  if (!isTemp) {
    try {
      db.exec("PRAGMA journal_mode = WAL;");
    } catch {
      // Fallback to default rollback journal mode if WAL is unavailable
    }
  }
  db.exec(`
    CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      stack TEXT NOT NULL DEFAULT '[]',
      features TEXT NOT NULL DEFAULT '[]',
      image_url TEXT NOT NULL,
      code_links TEXT NOT NULL DEFAULT '[]',
      live_url TEXT NOT NULL DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);

  const countRow = db
    .prepare("SELECT COUNT(*) AS count FROM projects")
    .get() as { count: number } | undefined;

  if (!countRow || countRow.count === 0) {
    const insertSeed = db.prepare(`
      INSERT INTO projects (title, description, stack, features, image_url, code_links, live_url, sort_order)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);
    SEED_PROJECTS.forEach((p, idx) => {
      insertSeed.run(
        p.title,
        p.description,
        JSON.stringify(p.stack),
        JSON.stringify(p.features),
        p.imageUrl,
        JSON.stringify(p.links.code ?? []),
        p.links.live ?? "",
        idx + 1
      );
    });
  }

  global.__portfolioDb = db;
  return db;
}

function safeParse<T>(raw: string, fallback: T): T {
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function rowToProject(row: ProjectRow): Project {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    stack: safeParse<string[]>(row.stack, []),
    features: safeParse<string[]>(row.features, []),
    imageUrl: row.image_url,
    sortOrder: row.sort_order,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    links: {
      code: safeParse<{ label: string; url: string }[]>(row.code_links, []),
      live: row.live_url || undefined,
    },
  };
}

export function listProjects(): Project[] {
  try {
    const db = getDb();
    const rows = db
      .prepare("SELECT * FROM projects ORDER BY sort_order ASC, id DESC")
      .all() as unknown as ProjectRow[];
    return rows.map(rowToProject);
  } catch (err) {
    console.error("[listProjects] Falling back to SEED_PROJECTS:", err);
    return SEED_PROJECTS.map((p, idx) => ({ ...p, id: idx + 1, sortOrder: idx + 1 }));
  }
}

export function getProjectById(id: number): Project | null {
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM projects WHERE id = ?")
    .get(id) as unknown as ProjectRow | undefined;
  return row ? rowToProject(row) : null;
}

export interface NormalizedProjectInput {
  title: string;
  description: string;
  stack: string[];
  features: string[];
  imageUrl: string;
  codeLinks: { label: string; url: string }[];
  liveUrl: string;
  sortOrder: number;
}

export function normalizeProjectPayload(body: Record<string, unknown>): {
  error?: string;
  data?: NormalizedProjectInput;
} {
  const title = typeof body.title === "string" ? body.title.trim() : "";
  const description =
    typeof body.description === "string" ? body.description.trim() : "";
  const imageUrl =
    typeof body.imageUrl === "string" ? body.imageUrl.trim() : "";

  if (!title) return { error: "Project title is required." };
  if (!description) return { error: "Project description is required." };
  if (!imageUrl) return { error: "Image URL is required." };

  const stack = Array.isArray(body.stack)
    ? body.stack.map((s) => String(s).trim()).filter(Boolean)
    : [];

  const features = Array.isArray(body.features)
    ? body.features.map((f) => String(f).trim()).filter(Boolean)
    : [];

  const linksObj =
    typeof body.links === "object" && body.links !== null
      ? (body.links as Record<string, unknown>)
      : {};

  const codeLinks = Array.isArray(linksObj.code)
    ? linksObj.code
        .map((c) => {
          const item =
            typeof c === "object" && c !== null
              ? (c as Record<string, unknown>)
              : {};
          return {
            label: String(item.label ?? "").trim(),
            url: String(item.url ?? "").trim(),
          };
        })
        .filter((c) => c.label && c.url)
    : [];

  const liveUrl =
    typeof linksObj.live === "string" ? linksObj.live.trim() : "";

  const sortOrder = Number.isFinite(Number(body.sortOrder))
    ? Number(body.sortOrder)
    : 0;

  return {
    data: {
      title,
      description,
      stack,
      features,
      imageUrl,
      codeLinks,
      liveUrl,
      sortOrder,
    },
  };
}
