import { NextRequest, NextResponse } from "next/server";
import { authenticateAdminRequest } from "@/lib/auth/session";
import { getDb, updateDb } from "@/lib/db";
import { SeoSettings } from "@/types/cms";

export async function GET(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  const db = getDb();
  return NextResponse.json({ seo: db.seo });
}

export async function PUT(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  try {
    const body: SeoSettings = await req.json();
    const updated = updateDb("seo", (current) => ({
      ...current,
      ...body,
    }));

    return NextResponse.json({ success: true, seo: updated });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to update SEO settings" }, { status: 500 });
  }
}
