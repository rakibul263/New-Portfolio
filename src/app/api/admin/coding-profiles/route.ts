import { NextRequest, NextResponse } from "next/server";
import { authenticateAdminRequest } from "@/lib/auth/session";
import { getDb, updateDb } from "@/lib/db";
import { CodingProfileItem } from "@/types/cms";

export async function GET(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  const db = getDb();
  return NextResponse.json({ codingProfiles: db.codingProfiles });
}

export async function POST(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  try {
    const body: Partial<CodingProfileItem> = await req.json();

    if (!body.platform || !body.handle) {
      return NextResponse.json({ error: "Platform and handle are required." }, { status: 400 });
    }

    const newProfile: CodingProfileItem = {
      id: body.id || `cp-${Date.now()}`,
      platform: body.platform,
      handle: body.handle,
      solved: Number(body.solved) || 0,
      rating: body.rating || "Active",
      maxRating: body.maxRating || "",
      rank: body.rank || "Solver",
      contests: Number(body.contests) || 0,
      url: body.url || "",
      iconType: body.iconType || body.platform.toLowerCase(),
      sortOrder: body.sortOrder || 99,
      published: body.published !== false,
    };

    const updated = updateDb("codingProfiles", (current) => [...current, newProfile]);

    return NextResponse.json({ success: true, codingProfiles: updated, item: newProfile }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to create coding profile" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  try {
    const body = await req.json();
    const { item, items } = body;

    if (items) {
      const updated = updateDb("codingProfiles", () => items);
      return NextResponse.json({ success: true, codingProfiles: updated });
    }

    if (!item || !item.id) {
      return NextResponse.json({ error: "Profile ID is required." }, { status: 400 });
    }

    const updated = updateDb("codingProfiles", (current) =>
      current.map((cp) => (cp.id === item.id ? { ...cp, ...item } : cp))
    );

    return NextResponse.json({ success: true, codingProfiles: updated });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to update coding profile" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Profile ID is required." }, { status: 400 });
    }

    const updated = updateDb("codingProfiles", (current) => current.filter((c) => c.id !== id));

    return NextResponse.json({ success: true, codingProfiles: updated });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to delete coding profile" }, { status: 500 });
  }
}
