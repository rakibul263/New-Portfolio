import { NextRequest, NextResponse } from "next/server";
import { authenticateAdminRequest } from "@/lib/auth/session";
import { getDb, updateDb } from "@/lib/db";
import { TestimonialItem } from "@/types/cms";

export async function GET(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  const db = getDb();
  return NextResponse.json({ testimonials: db.testimonials });
}

export async function POST(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  try {
    const body: Partial<TestimonialItem> = await req.json();

    if (!body.name || !body.text) {
      return NextResponse.json({ error: "Name and testimonial text are required." }, { status: 400 });
    }

    const newTestimonial: TestimonialItem = {
      id: body.id || `test-${Date.now()}`,
      name: body.name,
      role: body.role || "",
      company: body.company || "",
      avatar: body.avatar || "",
      text: body.text,
      rating: Number(body.rating) || 5,
      profileUrl: body.profileUrl || "",
      sortOrder: body.sortOrder || 99,
      published: body.published !== false,
    };

    const updated = updateDb("testimonials", (current) => [...current, newTestimonial]);

    return NextResponse.json({ success: true, testimonials: updated, item: newTestimonial }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to create testimonial" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  try {
    const body = await req.json();
    const { item, items } = body;

    if (items) {
      const updated = updateDb("testimonials", () => items);
      return NextResponse.json({ success: true, testimonials: updated });
    }

    if (!item || !item.id) {
      return NextResponse.json({ error: "Testimonial ID is required." }, { status: 400 });
    }

    const updated = updateDb("testimonials", (current) =>
      current.map((t) => (t.id === item.id ? { ...t, ...item } : t))
    );

    return NextResponse.json({ success: true, testimonials: updated });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to update testimonial" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Testimonial ID is required." }, { status: 400 });
    }

    const updated = updateDb("testimonials", (current) => current.filter((t) => t.id !== id));

    return NextResponse.json({ success: true, testimonials: updated });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to delete testimonial" }, { status: 500 });
  }
}
