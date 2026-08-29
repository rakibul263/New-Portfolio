import { NextRequest, NextResponse } from "next/server";
import { authenticateAdminRequest } from "@/lib/auth/session";
import { getDb, updateDb } from "@/lib/db";

export async function GET(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  const db = getDb();
  return NextResponse.json({ sections: db.sections });
}

export async function PUT(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  try {
    const body = await req.json();
    const { items, item } = body;

    if (items) {
      const updated = updateDb("sections", () => items);
      return NextResponse.json({ success: true, sections: updated });
    }

    if (item) {
      const updated = updateDb("sections", (current) =>
        current.map((s) => (s.id === item.id ? { ...s, ...item } : s))
      );
      return NextResponse.json({ success: true, sections: updated });
    }

    return NextResponse.json({ error: "Invalid payload." }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to update sections" }, { status: 500 });
  }
}
