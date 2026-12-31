import { NextRequest, NextResponse } from "next/server";
import {
  getDb,
  getProjectById,
  normalizeProjectPayload,
} from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type RouteContext = { params: Promise<{ id: string }> };

function parseId(raw: string): number | null {
  const num = Number(raw);
  return Number.isInteger(num) && num > 0 ? num : null;
}

export async function GET(_req: NextRequest, context: RouteContext) {
  const { id: rawId } = await context.params;
  const id = parseId(rawId);
  if (!id) {
    return NextResponse.json({ error: "Invalid project ID." }, { status: 400 });
  }

  const project = getProjectById(id);
  if (!project) {
    return NextResponse.json({ error: "Project not found." }, { status: 404 });
  }
  return NextResponse.json({ project });
}

export async function PUT(req: NextRequest, context: RouteContext) {
  const { id: rawId } = await context.params;
  const id = parseId(rawId);
  if (!id) {
    return NextResponse.json({ error: "Invalid project ID." }, { status: 400 });
  }

  try {
    const db = getDb();
    const existing = db.prepare("SELECT id FROM projects WHERE id = ?").get(id);
    if (!existing) {
      return NextResponse.json({ error: "Project not found." }, { status: 404 });
    }

    const body = (await req.json()) as Record<string, unknown>;
    const { error, data } = normalizeProjectPayload(body);
    if (error || !data) {
      return NextResponse.json(
        { error: error || "Invalid payload." },
        { status: 400 }
      );
    }

    db.prepare(
      `UPDATE projects
       SET title = ?, description = ?, stack = ?, features = ?, image_url = ?,
           code_links = ?, live_url = ?, sort_order = ?, updated_at = datetime('now')
       WHERE id = ?`
    ).run(
      data.title,
      data.description,
      JSON.stringify(data.stack),
      JSON.stringify(data.features),
      data.imageUrl,
      JSON.stringify(data.codeLinks),
      data.liveUrl,
      data.sortOrder,
      id
    );

    const project = getProjectById(id);
    return NextResponse.json({ project });
  } catch (err) {
    console.error("[PUT /api/projects/[id]]", err);
    return NextResponse.json(
      { error: "Failed to update project." },
      { status: 500 }
    );
  }
}

export async function DELETE(_req: NextRequest, context: RouteContext) {
  const { id: rawId } = await context.params;
  const id = parseId(rawId);
  if (!id) {
    return NextResponse.json({ error: "Invalid project ID." }, { status: 400 });
  }

  try {
    const db = getDb();
    const result = db.prepare("DELETE FROM projects WHERE id = ?").run(id);
    if (result.changes === 0) {
      return NextResponse.json({ error: "Project not found." }, { status: 404 });
    }
    return NextResponse.json({ deleted: true, id });
  } catch (err) {
    console.error("[DELETE /api/projects/[id]]", err);
    return NextResponse.json(
      { error: "Failed to delete project." },
      { status: 500 }
    );
  }
}
