import { NextRequest, NextResponse } from "next/server";
import { authenticateAdminRequest } from "@/lib/auth/session";
import { getDb, updateDb } from "@/lib/db";
import { EducationItem } from "@/types/cms";

export async function GET(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  const db = getDb();
  return NextResponse.json({ education: db.education });
}

export async function POST(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  try {
    const body: Partial<EducationItem> = await req.json();

    if (!body.institution || !body.degree) {
      return NextResponse.json({ error: "Institution and degree are required." }, { status: 400 });
    }

    const newEdu: EducationItem = {
      id: body.id || `edu-${Date.now()}`,
      institution: body.institution,
      degree: body.degree,
      department: body.department || "",
      period: body.period || `${body.startYear || "2020"} - ${body.endYear || "2024"}`,
      startYear: body.startYear || "",
      endYear: body.endYear || "",
      currentlyStudying: body.currentlyStudying || false,
      resultGpa: body.resultGpa || "",
      description: body.description || "",
      institutionLogo: body.institutionLogo || "",
      institutionUrl: body.institutionUrl || "",
      sortOrder: body.sortOrder || 99,
      published: body.published !== false,
    };

    const updated = updateDb("education", (current) => [...current, newEdu]);

    return NextResponse.json({ success: true, education: updated, item: newEdu }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to create education entry" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  try {
    const body = await req.json();
    const { item, items } = body;

    if (items) {
      const updated = updateDb("education", () => items);
      return NextResponse.json({ success: true, education: updated });
    }

    if (!item || !item.id) {
      return NextResponse.json({ error: "Education ID is required." }, { status: 400 });
    }

    const updated = updateDb("education", (current) =>
      current.map((edu) => (edu.id === item.id ? { ...edu, ...item } : edu))
    );

    return NextResponse.json({ success: true, education: updated });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to update education" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Education ID is required." }, { status: 400 });
    }

    const updated = updateDb("education", (current) => current.filter((e) => e.id !== id));

    return NextResponse.json({ success: true, education: updated });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to delete education entry" }, { status: 500 });
  }
}
