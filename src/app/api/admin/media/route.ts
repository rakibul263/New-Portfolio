import { NextRequest, NextResponse } from "next/server";
import { authenticateAdminRequest } from "@/lib/auth/session";
import { getDb, updateDb } from "@/lib/db";
import { MediaItem } from "@/types/cms";
import { uploadToCloudinary, deleteFromCloudinary } from "@/lib/cloudinary";
import fs from "fs";
import path from "path";

const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");

function ensureUploadDir() {
  if (!fs.existsSync(UPLOAD_DIR)) {
    fs.mkdirSync(UPLOAD_DIR, { recursive: true });
  }
}

export async function GET(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  const db = getDb();
  return NextResponse.json({ media: db.media });
}

export async function POST(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Sanitize filename and create unique name
    const sanitizedOriginal = file.name.replace(/[^a-zA-Z0-9.-]/g, "_");
    const ext = path.extname(sanitizedOriginal);
    const baseName = path.basename(sanitizedOriginal, ext);
    const uniqueFilename = `${baseName}_${Date.now()}${ext}`;

    let publicUrl = "";
    const isCloudinaryConfigured =
      process.env.CLOUDINARY_CLOUD_NAME &&
      process.env.CLOUDINARY_API_KEY &&
      process.env.CLOUDINARY_API_SECRET;

    if (isCloudinaryConfigured) {
      try {
        const isPdf = file.type === "application/pdf" || file.name.endsWith(".pdf");
        const cloudResult = await uploadToCloudinary(buffer, {
          folder: "portfolio/media",
          filename: uniqueFilename,
          resourceType: isPdf ? "raw" : "auto",
        });

        if (cloudResult && cloudResult.secure_url) {
          publicUrl = cloudResult.secure_url;
        }
      } catch (cloudErr) {
        console.warn("Cloudinary upload failed, falling back to local storage:", cloudErr);
      }
    }

    // Fallback to local storage if Cloudinary wasn't configured or failed
    if (!publicUrl) {
      ensureUploadDir();
      const filePath = path.join(UPLOAD_DIR, uniqueFilename);
      fs.writeFileSync(filePath, buffer);
      publicUrl = `/uploads/${uniqueFilename}`;
    }

    const newMedia: MediaItem = {
      id: `media-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      filename: uniqueFilename,
      originalName: file.name,
      url: publicUrl,
      mimeType: file.type || "application/octet-stream",
      size: file.size,
      uploadedAt: new Date().toISOString(),
    };

    const updated = updateDb("media", (current) => [newMedia, ...current]);

    return NextResponse.json({ success: true, media: updated, item: newMedia }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to upload file" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Media ID is required." }, { status: 400 });
    }

    const db = getDb();
    const item = db.media.find((m) => m.id === id);

    if (item) {
      // If hosted on Cloudinary, delete from Cloudinary
      if (item.url.includes("cloudinary.com")) {
        const isPdf = item.mimeType === "application/pdf" || item.filename.endsWith(".pdf");
        await deleteFromCloudinary(item.url, isPdf ? "raw" : "image");
      }

      // Also clean up local file if present
      const filePath = path.join(UPLOAD_DIR, item.filename);
      if (fs.existsSync(filePath)) {
        try {
          fs.unlinkSync(filePath);
        } catch {
          // Ignore
        }
      }
    }

    const updated = updateDb("media", (current) => current.filter((m) => m.id !== id));
    return NextResponse.json({ success: true, media: updated });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to delete file" }, { status: 500 });
  }
}
