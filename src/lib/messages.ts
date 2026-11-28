import { prisma } from "@/lib/prisma";
import { getDb, getDbAsync, updateDbAsync } from "@/lib/db";
import { CMSDatabase, ContactMessage } from "@/types/cms";

export const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
  Pragma: "no-cache",
  Expires: "0",
} as const;

function sortMessagesNewestFirst(messages: ContactMessage[]): ContactMessage[] {
  return [...messages].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

/**
 * Load CMS database and merge any messages persisted directly in PostgreSQL ContactMessage table.
 */
export async function getMessagesAsync(): Promise<{
  db: CMSDatabase;
  messages: ContactMessage[];
}> {
  let db: CMSDatabase;
  try {
    db = await getDbAsync();
  } catch {
    db = getDb();
  }

  const messageMap = new Map<string, ContactMessage>();
  for (const msg of db.messages || []) {
    if (msg && msg.id) {
      messageMap.set(msg.id, msg);
    }
  }

  try {
    const dbRows = await prisma.contactMessage.findMany({
      orderBy: { createdAt: "desc" },
    });

    for (const row of dbRows) {
      if (!messageMap.has(row.id)) {
        messageMap.set(row.id, {
          id: row.id,
          name: row.name,
          email: row.email,
          subject: row.subject || "General Inquiry",
          message: row.message,
          isRead: row.isRead,
          isArchived: false,
          createdAt: row.createdAt.toISOString(),
        });
      }
    }
  } catch (error) {
    console.warn("ContactMessage relational read fallback:", error);
  }

  return {
    db,
    messages: sortMessagesNewestFirst(Array.from(messageMap.values())),
  };
}

/**
 * Persist a new contact message to both CMSStore (awaited) and ContactMessage table.
 */
export async function createMessageAsync(newMessage: ContactMessage): Promise<void> {
  await updateDbAsync("messages", (current) => [newMessage, ...(current || [])]);

  try {
    await prisma.contactMessage.create({
      data: {
        id: newMessage.id,
        name: newMessage.name,
        email: newMessage.email,
        subject: newMessage.subject,
        message: newMessage.message,
        isRead: newMessage.isRead,
        createdAt: new Date(newMessage.createdAt),
      },
    });
  } catch (error) {
    console.warn("Direct contactMessage table insert note:", error);
  }
}

/**
 * Update read/archive state across both CMSStore and ContactMessage table.
 */
export async function updateMessagesStateAsync(options: {
  id?: string;
  isRead?: boolean;
  isArchived?: boolean;
  markAllRead?: boolean;
}): Promise<ContactMessage[]> {
  const { id, isRead, isArchived, markAllRead } = options;

  if (markAllRead) {
    await updateDbAsync("messages", (current) =>
      (current || []).map((msg) => ({ ...msg, isRead: true }))
    );

    try {
      await prisma.contactMessage.updateMany({
        data: { isRead: true },
      });
    } catch (error) {
      console.warn("Direct contactMessage markAllRead note:", error);
    }

    const { messages } = await getMessagesAsync();
    return messages;
  }

  if (id) {
    let missingFromCms: ContactMessage | null = null;
    try {
      const row = await prisma.contactMessage.findUnique({ where: { id } });
      if (row) {
        missingFromCms = {
          id: row.id,
          name: row.name,
          email: row.email,
          subject: row.subject || "General Inquiry",
          message: row.message,
          isRead: isRead !== undefined ? isRead : row.isRead,
          isArchived: isArchived !== undefined ? isArchived : false,
          createdAt: row.createdAt.toISOString(),
        };
      }
    } catch {
      // Ignore if table unavailable
    }

    await updateDbAsync("messages", (current) => {
      const list = current || [];
      const exists = list.some((msg) => msg.id === id);
      if (exists) {
        return list.map((msg) =>
          msg.id === id
            ? {
                ...msg,
                isRead: isRead !== undefined ? isRead : msg.isRead,
                isArchived: isArchived !== undefined ? isArchived : msg.isArchived,
              }
            : msg
        );
      }
      return missingFromCms ? [missingFromCms, ...list] : list;
    });

    if (isRead !== undefined) {
      try {
        await prisma.contactMessage.updateMany({
          where: { id },
          data: { isRead },
        });
      } catch (error) {
        console.warn("Direct contactMessage update note:", error);
      }
    }
  }

  const { messages } = await getMessagesAsync();
  return messages;
}

/**
 * Permanently delete a message from both CMSStore and ContactMessage table.
 */
export async function deleteMessageAsync(id: string): Promise<ContactMessage[]> {
  await updateDbAsync("messages", (current) =>
    (current || []).filter((msg) => msg.id !== id)
  );

  try {
    await prisma.contactMessage.deleteMany({
      where: { id },
    });
  } catch (error) {
    console.warn("Direct contactMessage delete note:", error);
  }

  const { messages } = await getMessagesAsync();
  return messages;
}
