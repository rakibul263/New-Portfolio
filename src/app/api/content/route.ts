import { NextResponse } from "next/server";
import { getDbAsync, getDb } from "@/lib/db";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET() {
  try {
    let db;
    try {
      db = await getDbAsync();
    } catch {
      db = getDb();
    }

    // Prepare public payload with only published items
    const publicContent = {
      profile: db.profile,
      hero: db.hero,
      about: db.about,
      skillCategories: db.skillCategories.sort((a, b) => a.sortOrder - b.sortOrder),
      skills: db.skills.filter((s) => s.enabled).sort((a, b) => a.sortOrder - b.sortOrder),
      projects: db.projects.filter((p) => p.published).sort((a, b) => a.sortOrder - b.sortOrder),
      experience: db.experience.filter((e) => e.published).sort((a, b) => a.sortOrder - b.sortOrder),
      education: db.education.filter((ed) => ed.published).sort((a, b) => a.sortOrder - b.sortOrder),
      certifications: db.certifications.filter((c) => c.published).sort((a, b) => a.sortOrder - b.sortOrder),
      codingProfiles: db.codingProfiles.filter((cp) => cp.published).sort((a, b) => a.sortOrder - b.sortOrder),
      testimonials: db.testimonials.filter((t) => t.published).sort((a, b) => a.sortOrder - b.sortOrder),
      services: db.services.filter((s) => s.published).sort((a, b) => a.sortOrder - b.sortOrder),
      blogs: db.blogs.filter((b) => b.published).sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()),
      socials: db.socials.filter((s) => s.enabled).sort((a, b) => a.sortOrder - b.sortOrder),
      navigation: db.navigation.filter((n) => n.enabled).sort((a, b) => a.sortOrder - b.sortOrder),
      sections: db.sections.filter((s) => s.enabled).sort((a, b) => a.sortOrder - b.sortOrder),
      seo: db.seo,
      lastUpdated: db.lastUpdated,
    };

    return NextResponse.json(publicContent, {
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
        "Pragma": "no-cache",
        "Expires": "0",
      },
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to fetch content" }, { status: 500 });
  }
}

