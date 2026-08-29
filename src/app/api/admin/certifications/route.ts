import { NextRequest, NextResponse } from "next/server";
import { authenticateAdminRequest } from "@/lib/auth/session";
import { getDb, updateDb } from "@/lib/db";
import { CertificationItem } from "@/types/cms";

export async function GET(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  const db = getDb();
  return NextResponse.json({ certifications: db.certifications });
}

export async function POST(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  try {
    const body: Partial<CertificationItem> = await req.json();

    if (!body.title || !body.issuer) {
      return NextResponse.json({ error: "Title and issuer are required." }, { status: 400 });
    }

    const newCert: CertificationItem = {
      id: body.id || `cert-${Date.now()}`,
      title: body.title,
      issuer: body.issuer,
      platform: body.platform || body.issuer,
      recipient: body.recipient || "Md. Rakibul Hasan",
      date: body.date || new Date().toISOString().split("T")[0],
      expirationDate: body.expirationDate || "",
      credentialId: body.credentialId || "",
      credentialUrl: body.credentialUrl || "",
      image: body.image || "/certificates/udemy-git-github.png",
      badge: body.badge || "VERIFIED CERTIFICATE",
      badgeClass: body.badgeClass || "text-[#052FAD] bg-[#052FAD]/10 border-[#052FAD]/25",
      description: body.description || "",
      skills: body.skills || [],
      sortOrder: body.sortOrder || 99,
      published: body.published !== false,
    };

    const updated = updateDb("certifications", (current) => [...current, newCert]);

    return NextResponse.json({ success: true, certifications: updated, item: newCert }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to create certification" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  try {
    const body = await req.json();
    const { item, items } = body;

    if (items) {
      const updated = updateDb("certifications", () => items);
      return NextResponse.json({ success: true, certifications: updated });
    }

    if (!item || !item.id) {
      return NextResponse.json({ error: "Certification ID is required." }, { status: 400 });
    }

    const updated = updateDb("certifications", (current) =>
      current.map((cert) => (cert.id === item.id ? { ...cert, ...item } : cert))
    );

    return NextResponse.json({ success: true, certifications: updated });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to update certification" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Certification ID is required." }, { status: 400 });
    }

    const updated = updateDb("certifications", (current) => current.filter((c) => c.id !== id));

    return NextResponse.json({ success: true, certifications: updated });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to delete certification" }, { status: 500 });
  }
}
