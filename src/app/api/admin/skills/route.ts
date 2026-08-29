import { NextRequest, NextResponse } from "next/server";
import { authenticateAdminRequest } from "@/lib/auth/session";
import { getDb, updateDb } from "@/lib/db";
import { SkillItem, SkillCategory } from "@/types/cms";

export async function GET(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  const db = getDb();
  return NextResponse.json({
    skills: db.skills,
    categories: db.skillCategories,
  });
}

export async function POST(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  try {
    const body = await req.json();
    const { type, item } = body;

    if (type === "category") {
      const newCategory: SkillCategory = {
        id: item.id || `cat-${Date.now()}`,
        title: item.title,
        badgeColorClass: item.badgeColorClass || "text-[#121212] bg-[#121212]/10 border-[#121212]/20",
        sortOrder: item.sortOrder || 99,
      };

      const updated = updateDb("skillCategories", (current) => [...current, newCategory]);
      return NextResponse.json({ success: true, categories: updated, item: newCategory }, { status: 201 });
    } else {
      const newSkill: SkillItem = {
        id: item.id || `skill-${Date.now()}`,
        name: item.name,
        categoryId: item.categoryId || "languages",
        level: item.level || "Proficient",
        yearsOfExperience: item.yearsOfExperience || 1,
        iconKey: item.iconKey || "Code",
        brandColor: item.brandColor || "#121212",
        showInMarquee: item.showInMarquee !== false,
        enabled: item.enabled !== false,
        sortOrder: item.sortOrder || 99,
      };

      const updated = updateDb("skills", (current) => [...current, newSkill]);
      return NextResponse.json({ success: true, skills: updated, item: newSkill }, { status: 201 });
    }
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to create skill" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  try {
    const body = await req.json();
    const { type, item, items, categories } = body;

    // Handle batch reorder
    if (items) {
      const updated = updateDb("skills", () => items);
      return NextResponse.json({ success: true, skills: updated });
    }

    if (categories) {
      const updated = updateDb("skillCategories", () => categories);
      return NextResponse.json({ success: true, categories: updated });
    }

    if (type === "category") {
      const updated = updateDb("skillCategories", (current) =>
        current.map((cat) => (cat.id === item.id ? { ...cat, ...item } : cat))
      );
      return NextResponse.json({ success: true, categories: updated });
    } else {
      const updated = updateDb("skills", (current) =>
        current.map((skill) => (skill.id === item.id ? { ...skill, ...item } : skill))
      );
      return NextResponse.json({ success: true, skills: updated });
    }
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to update skill" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    const type = searchParams.get("type") || "skill";

    if (!id) {
      return NextResponse.json({ error: "Item ID is required." }, { status: 400 });
    }

    if (type === "category") {
      const updated = updateDb("skillCategories", (current) =>
        current.filter((c) => c.id !== id)
      );
      // Also remove associated skills or reassign
      updateDb("skills", (current) => current.filter((s) => s.categoryId !== id));
      return NextResponse.json({ success: true, categories: updated });
    } else {
      const updated = updateDb("skills", (current) =>
        current.filter((s) => s.id !== id)
      );
      return NextResponse.json({ success: true, skills: updated });
    }
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to delete skill" }, { status: 500 });
  }
}
