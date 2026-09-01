import { NextRequest, NextResponse } from "next/server";
import { authenticateAdminRequest } from "@/lib/auth/session";
import { getDb, getDbAsync, updateDbAsync } from "@/lib/db";
import { BlogPostItem } from "@/types/cms";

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
    { blogs: db.blogs },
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
    const body: Partial<BlogPostItem> = await req.json();

    if (!body.title || !body.content) {
      return NextResponse.json({ error: "Title and content are required." }, { status: 400 });
    }

    const slug =
      body.slug ||
      body.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)+/g, "");

    const newBlog: BlogPostItem = {
      id: body.id || `blog-${Date.now()}`,
      title: body.title,
      slug,
      coverImage: body.coverImage || "",
      excerpt: body.excerpt || "",
      content: body.content,
      tags: body.tags || [],
      category: body.category ? body.category.trim() : "",
      author: body.author || "MD. Rakibul Hasan",
      publishedAt: body.publishedAt || new Date().toISOString(),
      published: body.published !== false,
      featured: body.featured || false,
      seoTitle: body.seoTitle || body.title,
      seoDescription: body.seoDescription || body.excerpt || "",
    };

    const updated = await updateDbAsync("blogs", (current) => [newBlog, ...current]);

    return NextResponse.json(
      { success: true, blogs: updated, item: newBlog },
      {
        status: 201,
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate",
        },
      }
    );
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to create blog post" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  try {
    const body = await req.json();
    const { item } = body;

    if (!item || !item.id) {
      return NextResponse.json({ error: "Blog ID is required." }, { status: 400 });
    }

    const updated = await updateDbAsync("blogs", (current) =>
      current.map((b) =>
        b.id === item.id
          ? {
              ...b,
              ...item,
              category: item.category !== undefined ? (item.category ? item.category.trim() : "") : b.category,
            }
          : b
      )
    );

    return NextResponse.json(
      { success: true, blogs: updated },
      {
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate",
        },
      }
    );
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to update blog post" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Blog ID is required." }, { status: 400 });
    }

    const updated = await updateDbAsync("blogs", (current) => current.filter((b) => b.id !== id));

    return NextResponse.json(
      { success: true, blogs: updated },
      {
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate",
        },
      }
    );
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to delete blog post" }, { status: 500 });
  }
}
