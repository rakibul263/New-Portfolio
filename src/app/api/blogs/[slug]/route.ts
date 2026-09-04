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

    const blogs = db.blogs || [];
    const blog = blogs.find(
      (b) =>
        b.published !== false &&
        (b.slug?.toLowerCase() === cleanSlug ||
          b.id === cleanSlug ||
          b.id.toLowerCase() === cleanSlug)
    );

    if (!blog) {
      return NextResponse.json({ error: "Article not found" }, { status: 404 });
    }

    // Quick light related items
    const relatedBlogs = blogs
      .filter((b) => b.published !== false && b.id !== blog.id)
      .slice(0, 3)
      .map((b) => ({
        id: b.id,
        slug: b.slug,
        title: b.title,
        excerpt: b.excerpt,
        coverImage: b.coverImage,
        category: b.category,
        tags: b.tags,
        publishedAt: b.publishedAt,
      }));

    return NextResponse.json(
      { blog, relatedBlogs },
      {
        headers: {
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
        },
      }
    );
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to fetch article" },
      { status: 500 }
    );
  }
}
