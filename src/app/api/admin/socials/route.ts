import { NextRequest, NextResponse } from "next/server";
import { authenticateAdminRequest } from "@/lib/auth/session";
import { getDb, updateDb } from "@/lib/db";
import { SocialLinkItem } from "@/types/cms";

export async function GET(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  const db = getDb();
  return NextResponse.json({ socials: db.socials });
}

export async function POST(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  try {
    const body: Partial<SocialLinkItem> = await req.json();

    if (!body.label || !body.href) {
      return NextResponse.json({ error: "Label and URL are required." }, { status: 400 });
    }

    const newSocial: SocialLinkItem = {
      id: body.id || `soc-${Date.now()}`,
      label: body.label,
      handle: body.handle || "",
      href: body.href,
      iconKey: body.iconKey || "link",
      enabled: body.enabled !== false,
      sortOrder: body.sortOrder || 99,
    };

    const updated = updateDb("socials", (current) => [...current, newSocial]);

    return NextResponse.json({ success: true, socials: updated, item: newSocial }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to create social link" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  try {
    const body = await req.json();
    const { item, items } = body;

    if (items) {
      const updated = updateDb("socials", () => items);
      return NextResponse.json({ success: true, socials: updated });
    }

    if (!item || !item.id) {
      return NextResponse.json({ error: "Social ID is required." }, { status: 400 });
    }

    const updated = updateDb("socials", (current) =>
      current.map((s) => (s.id === item.id ? { ...s, ...item } : s))
    );

    return NextResponse.json({ success: true, socials: updated });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to update social link" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Social ID is required." }, { status: 400 });
    }

    const updated = updateDb("socials", (current) => current.filter((s) => s.id !== id));

    return NextResponse.json({ success: true, socials: updated });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to delete social link" }, { status: 500 });
  }
}
