import { NextResponse } from "next/server";
import { getDbAsync, getDb } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(
  request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const params = await context.params;
    const rawSlug = params?.slug || "";
    const cleanSlug = decodeURIComponent(rawSlug).trim().toLowerCase();

    let db;
    try {
      db = await getDbAsync();
    } catch {
      db = getDb();
    }

    const projects = db.projects || [];
    const project = projects.find(
      (p) =>
        p.published !== false &&
        (p.slug?.toLowerCase() === cleanSlug ||
          p.id === cleanSlug ||
          p.id.toLowerCase() === cleanSlug)
    );

    if (!project) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    const relatedProjects = projects
      .filter((p) => p.published !== false && p.id !== project.id)
      .slice(0, 3)
      .map((p) => ({
        id: p.id,
        slug: p.slug,
        title: p.title,
        subtitle: p.subtitle,
        thumbnail: p.thumbnail,
        stack: p.stack,
        category: p.category,
      }));

    return NextResponse.json(
      { project, relatedProjects },
      {
        headers: {
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
        },
      }
    );
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to fetch project" },
      { status: 500 }
    );
  }
}
