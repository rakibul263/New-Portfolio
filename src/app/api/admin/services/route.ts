import { NextRequest, NextResponse } from "next/server";
import { authenticateAdminRequest } from "@/lib/auth/session";
import { getDb, updateDb } from "@/lib/db";
import { ServiceItem } from "@/types/cms";

export async function GET(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  const db = getDb();
  return NextResponse.json({ services: db.services });
}

export async function POST(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  try {
    const body: Partial<ServiceItem> = await req.json();

    if (!body.title || !body.description) {
      return NextResponse.json({ error: "Title and description are required." }, { status: 400 });
    }

    const newService: ServiceItem = {
      id: body.id || `srv-${Date.now()}`,
      num: body.num || "01",
      code: body.code || body.title.slice(0, 3).toUpperCase(),
      title: body.title,
      description: body.description,
      features: body.features || [],
      iconName: body.iconName || "Code",
      cardTilt: body.cardTilt || "rotate-0",
      tapeAngle: body.tapeAngle || "rotate-1",
      sortOrder: body.sortOrder || 99,
      published: body.published !== false,
    };

    const updated = updateDb("services", (current) => [...current, newService]);

    return NextResponse.json({ success: true, services: updated, item: newService }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to create service" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  try {
    const body = await req.json();
    const { item, items } = body;

    if (items) {
      const updated = updateDb("services", () => items);
      return NextResponse.json({ success: true, services: updated });
    }

    if (!item || !item.id) {
      return NextResponse.json({ error: "Service ID is required." }, { status: 400 });
    }

    const updated = updateDb("services", (current) =>
      current.map((s) => (s.id === item.id ? { ...s, ...item } : s))
    );

    return NextResponse.json({ success: true, services: updated });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to update service" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Service ID is required." }, { status: 400 });
    }

    const updated = updateDb("services", (current) => current.filter((s) => s.id !== id));

    return NextResponse.json({ success: true, services: updated });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to delete service" }, { status: 500 });
  }
}
