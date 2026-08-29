import { NextRequest, NextResponse } from "next/server";
import { authenticateAdminRequest } from "@/lib/auth/session";
import { getDb, getDbAsync } from "@/lib/db";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  let db;
  try {
    db = await getDbAsync();
  } catch {
    db = getDb();
  }

  const unreadMessages = db.messages.filter((m) => !m.isRead).length;
  const totalProjects = db.projects.length;
  const publishedProjects = db.projects.filter((p) => p.published).length;
  const totalSkills = db.skills.length;
  const activeSkills = db.skills.filter((s) => s.enabled).length;
  const totalExperience = db.experience.length;
  const totalEducation = db.education.length;
  const totalCertificates = db.certifications.length;
  const totalCodingProfiles = db.codingProfiles.length;
  const totalTestimonials = db.testimonials.length;
  const totalBlogs = db.blogs.length;
  const totalMedia = db.media.length;
  const totalMessages = db.messages.length;

  const recentMessages = db.messages.slice(0, 5);
  const recentProjects = db.projects.slice(0, 5);

  return NextResponse.json({
    stats: {
      totalProjects,
      publishedProjects,
      totalSkills,
      activeSkills,
      totalExperience,
      totalEducation,
      totalCertificates,
      totalCodingProfiles,
      totalTestimonials,
      totalBlogs,
      totalMedia,
      totalMessages,
      unreadMessages,
      lastUpdated: db.lastUpdated,
    },
    recentMessages,
    recentProjects,
  });
}
