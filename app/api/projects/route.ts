import { NextRequest, NextResponse } from "next/server";
import {
  getDb,
  listProjects,
  getProjectById,
  normalizeProjectPayload,
} from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const projects = listProjects();
    return NextResponse.json({ projects });
  } catch (err) {
    console.error("[GET /api/projects]", err);
    return NextResponse.json(
      { error: "Failed to load projects from SQLite." },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Record<string, unknown>;
    const { error, data } = normalizeProjectPayload(body);
    if (error || !data) {
      return NextResponse.json(
        { error: error || "Invalid payload." },
        { status: 400 }
      );
    }

    const db = getDb();
    const result = db
      .prepare(
        `INSERT INTO projects (title, description, stack, features, image_url, code_links, live_url, sort_order)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        data.title,
        data.description,
        JSON.stringify(data.stack),
        JSON.stringify(data.features),
        data.imageUrl,
        JSON.stringify(data.codeLinks),
        data.liveUrl,
        data.sortOrder
      );

    const project = getProjectById(Number(result.lastInsertRowid));
    return NextResponse.json({ project }, { status: 201 });
  } catch (err) {
    console.error("[POST /api/projects]", err);
    return NextResponse.json(
      { error: "Failed to create project." },
      { status: 500 }
    );
  }
}
