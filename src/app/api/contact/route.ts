import { NextRequest, NextResponse } from "next/server";
import { authenticateAdminRequest } from "@/lib/auth/session";
import {
  NO_STORE_HEADERS,
  createMessageAsync,
  getMessagesAsync,
  updateMessagesStateAsync,
} from "@/lib/messages";
import { ContactMessage } from "@/types/cms";
import { checkRateLimit, getClientIp } from "@/lib/security/rateLimit";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  try {
    const { messages } = await getMessagesAsync();
    const unread = messages.filter((m) => !m.isRead);
    const recent = messages.slice(0, 8);

    return NextResponse.json(
      {
        total: messages.length,
        unreadCount: unread.length,
        recentMessages: recent,
        hasUnread: unread.length > 0,
        latestMessage: recent[0] || null,
      },
      { headers: NO_STORE_HEADERS }
    );
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to fetch notification stats." },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}

export async function PUT(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  try {
    const body = await req.json();
    const { id, markAllRead } = body;

    if (markAllRead) {
      const updated = await updateMessagesStateAsync({ markAllRead: true });
      return NextResponse.json(
        { success: true, messages: updated },
        { headers: NO_STORE_HEADERS }
      );
    }

    if (id) {
      const updated = await updateMessagesStateAsync({ id, isRead: true });
      return NextResponse.json(
        { success: true, messages: updated },
        { headers: NO_STORE_HEADERS }
      );
    }

    return NextResponse.json(
      { error: "Missing id or markAllRead" },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to update message." },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req.headers);
    const rateCheck = checkRateLimit(`contact:${ip}`, 5, 10 * 60 * 1000); // Max 5 submissions per 10 mins

    if (!rateCheck.success) {
      return NextResponse.json(
        { error: "Too many messages sent. Please wait a few minutes before trying again." },
        { status: 429, headers: NO_STORE_HEADERS }
      );
    }

    const body = await req.json();
    const trimmedName = String(body?.name || "").trim();
    const trimmedEmail = String(body?.email || "").trim();
    const trimmedMessage = String(body?.message || "").trim();
    const trimmedSubject = String(body?.subject || "General Inquiry").trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const newMessage: ContactMessage = {
      id: `msg-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      name: trimmedName.slice(0, 100),
      email: trimmedEmail.slice(0, 120),
      subject: (trimmedSubject || "General Inquiry").slice(0, 150),
      message: trimmedMessage.slice(0, 3000),
      createdAt: new Date().toISOString(),
      isRead: false,
      isArchived: false,
    };

    await createMessageAsync(newMessage);

    return NextResponse.json(
      { success: true, message: "Transmission received successfully.", id: newMessage.id, item: newMessage },
      { status: 201, headers: NO_STORE_HEADERS }
    );
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to submit message." },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
