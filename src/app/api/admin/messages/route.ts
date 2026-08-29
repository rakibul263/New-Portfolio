import { NextRequest, NextResponse } from "next/server";
import { authenticateAdminRequest } from "@/lib/auth/session";
import { getDb, updateDb } from "@/lib/db";

export async function GET(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  const db = getDb();
  return NextResponse.json({ messages: db.messages });
}

export async function PUT(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  try {
    const body = await req.json();
    const { id, isRead, isArchived, markAllRead } = body;

    if (markAllRead) {
      const updated = updateDb("messages", (current) =>
        current.map((msg) => ({ ...msg, isRead: true }))
      );
      return NextResponse.json({ success: true, messages: updated });
    }

    if (!id) {
      return NextResponse.json({ error: "Message ID is required." }, { status: 400 });
    }

    const updated = updateDb("messages", (current) =>
      current.map((msg) =>
        msg.id === id
          ? {
              ...msg,
              isRead: isRead !== undefined ? isRead : msg.isRead,
              isArchived: isArchived !== undefined ? isArchived : msg.isArchived,
            }
          : msg
      )
    );

    return NextResponse.json({ success: true, messages: updated });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to update message" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Message ID is required." }, { status: 400 });
    }

    const updated = updateDb("messages", (current) => current.filter((m) => m.id !== id));

    return NextResponse.json({ success: true, messages: updated });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to delete message" }, { status: 500 });
  }
}
