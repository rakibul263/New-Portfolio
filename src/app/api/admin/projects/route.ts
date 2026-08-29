import { NextRequest, NextResponse } from "next/server";
import { authenticateAdminRequest } from "@/lib/auth/session";
import { getDb, getDbAsync, updateDb } from "@/lib/db";
import { ProjectItem } from "@/types/cms";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  let db;
  try {
    db = await getDbAsync();
  } catch {
    db = getDb();
  }
  return NextResponse.json(
    { projects: db.projects },
    {
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
        "Pragma": "no-cache",
        "Expires": "0",
      },
    }
  );
}

export async function POST(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  try {
    const body: Partial<ProjectItem> = await req.json();

    if (!body.title) {
      return NextResponse.json({ error: "Project title is required." }, { status: 400 });
    }

    const slug =
      body.slug ||
      body.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)+/g, "");

    const newProject: ProjectItem = {
      id: body.id || `proj-${Date.now()}`,
      title: body.title,
      subtitle: body.subtitle || "",
      slug,
      category: body.category || "fullstack",
      description: body.description || "",
      longDescription: body.longDescription || "",
      thumbnail: body.thumbnail || "",
      gallery: body.gallery || [],
      stack: body.stack || [],
      liveUrl: body.liveUrl || "",
      githubUrl: body.githubUrl || "",
      metrics: body.metrics || "",
      highlights: body.highlights || [],
      featured: body.featured || false,
      year: body.year || new Date().getFullYear().toString(),
      sortOrder: body.sortOrder || 99,
      published: body.published !== false,
    };

    const updated = updateDb("projects", (current) => [...current, newProject]);

    return NextResponse.json({ success: true, projects: updated, project: newProject }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to create project" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  try {
    const body = await req.json();
    const { item, items } = body;

    if (items) {
      const updated = updateDb("projects", () => items);
      return NextResponse.json({ success: true, projects: updated });
    }

    if (!item || !item.id) {
      return NextResponse.json({ error: "Project ID is required." }, { status: 400 });
    }

    const updated = updateDb("projects", (current) =>
      current.map((proj) => (proj.id === item.id ? { ...proj, ...item } : proj))
    );

    return NextResponse.json({ success: true, projects: updated });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to update project" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Project ID is required." }, { status: 400 });
    }

    const updated = updateDb("projects", (current) => current.filter((p) => p.id !== id));

    return NextResponse.json({ success: true, projects: updated });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to delete project" }, { status: 500 });
  }
}
