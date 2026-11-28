import fs from "fs";
import path from "path";
import { CMSDatabase } from "@/types/cms";
import { INITIAL_CMS_DATA } from "./initialData";
import { prisma } from "@/lib/prisma";

const DB_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DB_DIR, "cms_db.json");

// In-memory runtime cache for microsecond reads
let cachedDb: CMSDatabase | null = null;
let isInitialized = false;

function ensureDbDirectory() {
  if (!fs.existsSync(DB_DIR)) {
    fs.mkdirSync(DB_DIR, { recursive: true });
  }
}

/**
 * Ensure navigation items always include essential site routes (like articles/blogs)
 */
function mergeNavigation(savedNav?: any[]): any[] {
  if (!savedNav || savedNav.length === 0) {
    return INITIAL_CMS_DATA.navigation;
  }

  const hasBlogs = savedNav.some(
    (n) => n.sectionId === "blogs" || n.sectionId === "blog" || n.id === "nav-blogs"
  );

  if (!hasBlogs) {
    const updated = [...savedNav];
    const contactIdx = updated.findIndex((n) => n.sectionId === "contact");
    const blogsItem = {
      id: "nav-blogs",
      label: "04. ARTICLES",
      sectionId: "blogs",
      sortOrder: 4,
      enabled: true,
    };

    if (contactIdx !== -1) {
      updated.splice(contactIdx, 0, blogsItem);
    } else {
      updated.push(blogsItem);
    }

    return updated.map((item, idx) => {
      const numStr = String(idx + 1).padStart(2, "0");
      const cleanLabel = (item.label || "").replace(/^\d+\.\s*/, "").trim();
      return {
        ...item,
        sortOrder: idx + 1,
        label: `${numStr}. ${cleanLabel.toUpperCase()}`,
      };
    });
  }

  return savedNav;
}

/**
 * Deep merge utility to ensure all keys from initial data exist in loaded database
 */
function mergeWithDefaults(saved: Partial<CMSDatabase>): CMSDatabase {
  const mergedNav = mergeNavigation(saved.navigation);
  const mergedBlogs = Array.isArray(saved.blogs) ? saved.blogs : INITIAL_CMS_DATA.blogs;

  return {
    ...INITIAL_CMS_DATA,
    ...saved,
    profile: { ...INITIAL_CMS_DATA.profile, ...(saved.profile || {}) },
    hero: {
      ...INITIAL_CMS_DATA.hero,
      ...(saved.hero || {}),
      codeLines: saved.hero?.codeLines || INITIAL_CMS_DATA.hero.codeLines,
      metrics: saved.hero?.metrics || INITIAL_CMS_DATA.hero.metrics,
      capabilities: saved.hero?.capabilities || INITIAL_CMS_DATA.hero.capabilities,
      flowSteps: saved.hero?.flowSteps || INITIAL_CMS_DATA.hero.flowSteps,
    },
    about: {
      ...INITIAL_CMS_DATA.about,
      ...(saved.about || {}),
      specializations: saved.about?.specializations || INITIAL_CMS_DATA.about.specializations,
      statistics: saved.about?.statistics || INITIAL_CMS_DATA.about.statistics,
    },
    skillCategories: saved.skillCategories || INITIAL_CMS_DATA.skillCategories,
    skills: saved.skills || INITIAL_CMS_DATA.skills,
    projects: saved.projects || INITIAL_CMS_DATA.projects,
    experience: saved.experience || INITIAL_CMS_DATA.experience,
    education: saved.education || INITIAL_CMS_DATA.education,
    certifications: saved.certifications || INITIAL_CMS_DATA.certifications,
    codingProfiles: saved.codingProfiles || INITIAL_CMS_DATA.codingProfiles,
    testimonials: saved.testimonials || INITIAL_CMS_DATA.testimonials,
    services: saved.services || INITIAL_CMS_DATA.services,
    blogs: mergedBlogs,
    messages: Array.isArray(saved.messages) ? saved.messages : INITIAL_CMS_DATA.messages,
    socials: saved.socials || INITIAL_CMS_DATA.socials,
    navigation: mergedNav,
    sections: saved.sections || INITIAL_CMS_DATA.sections,
    seo: { ...INITIAL_CMS_DATA.seo, ...(saved.seo || {}) },
    media: saved.media || INITIAL_CMS_DATA.media,
    users: saved.users && saved.users.length > 0 ? saved.users : INITIAL_CMS_DATA.users,
    lastUpdated: saved.lastUpdated || new Date().toISOString(),
  };
}

/**
 * Asynchronously sync with Neon PostgreSQL via Prisma
 */
async function syncToPostgres(data: CMSDatabase): Promise<void> {
  try {
    await prisma.cMSStore.upsert({
      where: { key: "main_cms" },
      create: {
        id: "main",
        key: "main_cms",
        data: data as any,
        lastUpdated: new Date(data.lastUpdated),
      },
      update: {
        data: data as any,
        lastUpdated: new Date(data.lastUpdated),
      },
    });
  } catch (error) {
    console.error("Prisma Neon sync error (continuing with local cache):", error);
  }
}

/**
 * Asynchronously load from Neon PostgreSQL via Prisma
 */
export async function getDbAsync(): Promise<CMSDatabase> {
  try {
    const record = await prisma.cMSStore.findUnique({
      where: { key: "main_cms" },
    });

    if (record && record.data) {
      const parsed = mergeWithDefaults(record.data as Partial<CMSDatabase>);
      cachedDb = parsed;
      saveLocalBackup(parsed);
      return parsed;
    }

    // Seed database if empty
    const initial = getDb();
    await syncToPostgres(initial);
    return initial;
  } catch (error) {
    console.warn("Prisma fetch error, falling back to local storage:", error);
    return getDb();
  }
}

/**
 * Save backup to local filesystem
 */
function saveLocalBackup(data: CMSDatabase) {
  try {
    ensureDbDirectory();
    const tempFile = `${DB_FILE}.tmp.${Date.now()}`;
    const serialized = JSON.stringify(data, null, 2);
    fs.writeFileSync(tempFile, serialized, "utf-8");
    fs.renameSync(tempFile, DB_FILE);
  } catch (err) {
    try {
      fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), "utf-8");
    } catch {
      // Ignore fallback filesystem write error
    }
  }
}

let lastFileReadTime = 0;

/**
 * Get the full CMS database synchronously with mtime-based hot reloading.
 */
export function getDb(): CMSDatabase {
  ensureDbDirectory();

  if (fs.existsSync(DB_FILE)) {
    try {
      const stats = fs.statSync(DB_FILE);
      if (!cachedDb || stats.mtimeMs > lastFileReadTime) {
        const raw = fs.readFileSync(DB_FILE, "utf-8");
        const parsed = JSON.parse(raw);
        cachedDb = mergeWithDefaults(parsed);
        lastFileReadTime = stats.mtimeMs;
      }
    } catch (error) {
      console.error("Error reading CMS DB file:", error);
      if (!cachedDb) {
        cachedDb = INITIAL_CMS_DATA;
      }
    }
  } else {
    cachedDb = INITIAL_CMS_DATA;
    saveLocalBackup(INITIAL_CMS_DATA);
  }

  // Trigger background sync from Postgres if not yet initialized
  if (!isInitialized) {
    isInitialized = true;
    getDbAsync().catch(() => {});
  }

  return cachedDb;
}

/**
 * Save the full CMS database to memory, local file backup, and Neon PostgreSQL.
 */
export function saveDb(data: CMSDatabase): void {
  data.lastUpdated = new Date().toISOString();
  cachedDb = data;

  // 1. Write local disk backup
  saveLocalBackup(data);

  // 2. Persist to Neon PostgreSQL via Prisma
  syncToPostgres(data).catch((err) => {
    console.error("Failed to asynchronously persist to Neon PostgreSQL:", err);
  });
}

/**
 * Asynchronous save operation
 */
export async function saveDbAsync(data: CMSDatabase): Promise<void> {
  data.lastUpdated = new Date().toISOString();
  cachedDb = data;
  saveLocalBackup(data);
  await syncToPostgres(data);
}

/**
 * Helper to update a specific section of the database synchronously.
 */
export function updateDb<K extends keyof CMSDatabase>(
  section: K,
  updater: (current: CMSDatabase[K]) => CMSDatabase[K]
): CMSDatabase[K] {
  const db = getDb();
  const updatedValue = updater(db[section]);
  db[section] = updatedValue;
  saveDb(db);
  return updatedValue;
}

/**
 * Helper to update a specific section of the database asynchronously with guaranteed Postgres sync.
 */
export async function updateDbAsync<K extends keyof CMSDatabase>(
  section: K,
  updater: (current: CMSDatabase[K]) => CMSDatabase[K]
): Promise<CMSDatabase[K]> {
  let db: CMSDatabase;
  try {
    db = await getDbAsync();
  } catch {
    db = getDb();
  }
  const updatedValue = updater(db[section]);
  db[section] = updatedValue;
  await saveDbAsync(db);
  return updatedValue;
}
