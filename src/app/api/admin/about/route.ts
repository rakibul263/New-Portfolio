import { NextRequest, NextResponse } from "next/server";
import { authenticateAdminRequest } from "@/lib/auth/session";
import { getDb, updateDb } from "@/lib/db";
import { AboutData } from "@/types/cms";

export async function GET(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  const db = getDb();
  return NextResponse.json({ about: db.about });
}

export async function PUT(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  try {
    const body: AboutData = await req.json();
    const updated = updateDb("about", (current) => ({
      ...current,
      ...body,
    }));

    return NextResponse.json({ success: true, about: updated });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to update about section" }, { status: 500 });
  }
}
