import { NextRequest, NextResponse } from "next/server";
import { getDb, updateDb } from "@/lib/db";
import { ContactMessage } from "@/types/cms";
import { checkRateLimit, getClientIp } from "@/lib/security/rateLimit";

export async function GET() {
  try {
    const db = getDb();
    const messages = db.messages || [];
    const unread = messages.filter((m) => !m.isRead);
    const recent = messages.slice(0, 8);

    return NextResponse.json({
      total: messages.length,
      unreadCount: unread.length,
      recentMessages: recent,
      hasUnread: unread.length > 0,
      latestMessage: recent[0] || null,
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to fetch notification stats." },
      { status: 500 }
    );
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, markAllRead } = body;

    if (markAllRead) {
      const updated = updateDb("messages", (current) =>
        current.map((msg) => ({ ...msg, isRead: true }))
      );
      return NextResponse.json({ success: true, messages: updated });
    }

    if (id) {
      const updated = updateDb("messages", (current) =>
        current.map((msg) => (msg.id === id ? { ...msg, isRead: true } : msg))
      );
      return NextResponse.json({ success: true, messages: updated });
    }

    return NextResponse.json({ error: "Missing id or markAllRead" }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to update message." },
      { status: 500 }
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
        { status: 429 }
      );
    }

    const body = await req.json();
    const { name, email, subject, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const newMessage: ContactMessage = {
      id: `msg-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      name: String(name).trim().slice(0, 100),
      email: String(email).trim().slice(0, 120),
      subject: String(subject || "General Inquiry").trim().slice(0, 150),
      message: String(message).trim().slice(0, 3000),
      createdAt: new Date().toISOString(),
      isRead: false,
      isArchived: false,
    };

    updateDb("messages", (current) => [newMessage, ...current]);

    // Also persist directly into relational ContactMessage table in PostgreSQL
    try {
      const { prisma } = await import("@/lib/prisma");
      await prisma.contactMessage.create({
        data: {
          id: newMessage.id,
          name: newMessage.name,
          email: newMessage.email,
          subject: newMessage.subject,
          message: newMessage.message,
          isRead: false,
          createdAt: new Date(newMessage.createdAt),
        },
      });
    } catch (e) {
      console.warn("Direct contactMessage table insert note:", e);
    }

    return NextResponse.json(
      { success: true, message: "Transmission received successfully.", id: newMessage.id, item: newMessage },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to submit message." },
      { status: 500 }
    );
  }
}
