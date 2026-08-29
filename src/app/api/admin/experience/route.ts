import { NextRequest, NextResponse } from "next/server";
import { authenticateAdminRequest } from "@/lib/auth/session";
import { getDb, updateDb } from "@/lib/db";
import { ExperienceItem } from "@/types/cms";

export async function GET(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  const db = getDb();
  return NextResponse.json({ experience: db.experience });
}

export async function POST(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  try {
    const body: Partial<ExperienceItem> = await req.json();

    if (!body.company || !body.position) {
      return NextResponse.json({ error: "Company and position are required." }, { status: 400 });
    }

    const newExp: ExperienceItem = {
      id: body.id || `exp-${Date.now()}`,
      company: body.company,
      position: body.position,
      employmentType: body.employmentType || "Full-time",
      location: body.location || "Remote",
      startDate: body.startDate || "2024-01",
      endDate: body.endDate || "",
      currentlyWorking: body.currentlyWorking || false,
      description: body.description || "",
      responsibilities: body.responsibilities || [],
      technologies: body.technologies || [],
      companyLogo: body.companyLogo || "",
      companyUrl: body.companyUrl || "",
      sortOrder: body.sortOrder || 99,
      published: body.published !== false,
    };

    const updated = updateDb("experience", (current) => [...current, newExp]);

    return NextResponse.json({ success: true, experience: updated, item: newExp }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to create experience" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  try {
    const body = await req.json();
    const { item, items } = body;

    if (items) {
      const updated = updateDb("experience", () => items);
      return NextResponse.json({ success: true, experience: updated });
    }

    if (!item || !item.id) {
      return NextResponse.json({ error: "Experience ID is required." }, { status: 400 });
    }

    const updated = updateDb("experience", (current) =>
      current.map((exp) => (exp.id === item.id ? { ...exp, ...item } : exp))
    );

    return NextResponse.json({ success: true, experience: updated });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to update experience" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Experience ID is required." }, { status: 400 });
    }

    const updated = updateDb("experience", (current) => current.filter((e) => e.id !== id));

    return NextResponse.json({ success: true, experience: updated });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to delete experience" }, { status: 500 });
  }
}
