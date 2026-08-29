import { NextRequest, NextResponse } from "next/server";
import { authenticateAdminRequest } from "@/lib/auth/session";
import { getDb, updateDb } from "@/lib/db";
import { NavItem } from "@/types/cms";

export async function GET(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  const db = getDb();
  return NextResponse.json({ navigation: db.navigation });
}

export async function PUT(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  try {
    const body = await req.json();
    const { items, item } = body;

    if (items) {
      const updated = updateDb("navigation", () => items);
      return NextResponse.json({ success: true, navigation: updated });
    }

    if (item) {
      const updated = updateDb("navigation", (current) =>
        current.map((n) => (n.id === item.id ? { ...n, ...item } : n))
      );
      return NextResponse.json({ success: true, navigation: updated });
    }

    return NextResponse.json({ error: "Invalid payload." }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to update navigation" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  try {
    const body: Partial<NavItem> = await req.json();

    if (!body.label || !body.sectionId) {
      return NextResponse.json({ error: "Label and Section ID are required." }, { status: 400 });
    }

    const newItem: NavItem = {
      id: body.id || `nav-${Date.now()}`,
      label: body.label,
      sectionId: body.sectionId,
      enabled: body.enabled !== false,
      sortOrder: body.sortOrder || 99,
    };

    const updated = updateDb("navigation", (current) => [...current, newItem]);
    return NextResponse.json({ success: true, navigation: updated, item: newItem }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to add navigation item" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Navigation item ID is required." }, { status: 400 });
    }

    const updated = updateDb("navigation", (current) => current.filter((n) => n.id !== id));
    return NextResponse.json({ success: true, navigation: updated });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to delete navigation item" }, { status: 500 });
  }
}
