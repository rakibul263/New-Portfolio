import { NextRequest, NextResponse } from "next/server";
import { authenticateAdminRequest } from "@/lib/auth/session";
import {
  NO_STORE_HEADERS,
  deleteMessageAsync,
  getMessagesAsync,
  updateMessagesStateAsync,
} from "@/lib/messages";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  try {
    const { messages } = await getMessagesAsync();
    return NextResponse.json({ messages }, { headers: NO_STORE_HEADERS });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to fetch messages" },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}

export async function PUT(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  try {
    const body = await req.json();
    const { id, isRead, isArchived, markAllRead } = body;

    if (markAllRead) {
      const updated = await updateMessagesStateAsync({ markAllRead: true });
      return NextResponse.json(
        { success: true, messages: updated },
        { headers: NO_STORE_HEADERS }
      );
    }

    if (!id) {
      return NextResponse.json(
        { error: "Message ID is required." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const updated = await updateMessagesStateAsync({ id, isRead, isArchived });

    return NextResponse.json(
      { success: true, messages: updated },
      { headers: NO_STORE_HEADERS }
    );
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to update message" },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}

export async function DELETE(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { error: "Message ID is required." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const updated = await deleteMessageAsync(id);

    return NextResponse.json(
      { success: true, messages: updated },
      { headers: NO_STORE_HEADERS }
    );
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to delete message" },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
