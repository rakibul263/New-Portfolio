"use client";

import React, { useState, useEffect } from "react";
import { Mail, Check, Trash2, MailOpen, Reply, RefreshCw, Star, Inbox } from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminTable, Column } from "@/components/admin/AdminTable";
import { AdminModal } from "@/components/admin/AdminModal";
import { ConfirmModal } from "@/components/admin/ConfirmModal";
import { Button } from "@/components/admin/FormControls";
import { useToast } from "@/components/admin/AdminToast";
import { ContactMessage } from "@/types/cms";

export default function MessagesAdminPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
  const [filterTab, setFilterTab] = useState("all");
  const { success, error } = useToast();

  const fetchMessages = async () => {
    try {
      const res = await fetch("/api/admin/messages", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setMessages(data.messages || []);
      }
    } catch {
      error("Failed to load messages.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        fetchMessages();
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  const handleToggleRead = async (message: ContactMessage) => {
    try {
      const res = await fetch("/api/admin/messages", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: message.id, isRead: !message.isRead }),
      });
      const data = await res.json();
      if (res.ok) {
        setMessages(data.messages);
        success(`Message marked as ${!message.isRead ? "read" : "unread"}.`);
      }
    } catch {
      error("Failed to update message status.");
    }
  };

  const handleMarkAllRead = async () => {
    try {
      const res = await fetch("/api/admin/messages", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ markAllRead: true }),
      });
      const data = await res.json();
      if (res.ok) {
        setMessages(data.messages);
        success("All messages marked as read.");
      }
    } catch {
      error("Failed to mark all as read.");
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTargetId) return;

    try {
      const res = await fetch(`/api/admin/messages?id=${deleteTargetId}`, { method: "DELETE" });
      const data = await res.json();
      if (res.ok) {
        setMessages(data.messages);
        success("Transmission deleted permanently.");
        if (selectedMessage?.id === deleteTargetId) setSelectedMessage(null);
      }
    } catch {
      error("Failed to delete transmission.");
    } finally {
      setDeleteTargetId(null);
    }
  };

  const handleOpenMessage = (msg: ContactMessage) => {
    setSelectedMessage(msg);
    if (!msg.isRead) {
      handleToggleRead(msg);
    }
  };

  const unreadCount = messages.filter((m) => !m.isRead).length;

  const displayedMessages =
    filterTab === "unread"
      ? messages.filter((m) => !m.isRead)
      : filterTab === "read"
      ? messages.filter((m) => m.isRead)
      : messages;

  const filterTabs = [
    { id: "all", label: "ALL INQUIRIES", count: messages.length },
    { id: "unread", label: "UNREAD", count: unreadCount },
    { id: "read", label: "READ", count: messages.length - unreadCount },
  ];

  const columns: Column<ContactMessage>[] = [
    {
      key: "name",
      header: "SENDER & EMAIL",
      sortable: true,
      render: (item) => (
        <div className="space-y-0.5 cursor-pointer" onClick={() => handleOpenMessage(item)}>
          <div className="flex items-center gap-2">
            {!item.isRead && (
              <span className="w-2 h-2 rounded-full bg-[#DC2626] shrink-0 animate-pulse" />
            )}
            <span className={`font-serif text-[14px] ${!item.isRead ? "font-bold text-[#121212]" : "text-[#4A453E]"}`}>
              {item.name}
            </span>
          </div>
          <span className="font-mono text-[11px] text-[#6B655D] block">{item.email}</span>
        </div>
      ),
    },
    {
      key: "subject",
      header: "SUBJECT / MESSAGE",
      render: (item) => (
        <div className="cursor-pointer max-w-md" onClick={() => handleOpenMessage(item)}>
          <span className="font-mono font-bold text-[12px] text-[#121212] block truncate">
            {item.subject || "No Subject Specified"}
          </span>
          <p className="font-sans text-[12px] text-[#6B655D] truncate">{item.message}</p>
        </div>
      ),
    },
    {
      key: "createdAt",
      header: "DATE & TIME",
      sortable: true,
      render: (item) => (
        <span className="font-mono text-[10.5px] text-[#6B655D]">
          {new Date(item.createdAt).toLocaleDateString()} {new Date(item.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
        </span>
      ),
    },
  ];

  return (
    <AdminLayout>
      <AdminPageHeader
        sectionNum="14. MESSAGES"
        title="Direct Transmissions & Messages"
        subtitle={`Review inquiries submitted through your portfolio contact form. ${unreadCount} unread.`}
        actions={
          <div className="flex items-center gap-2">
            {unreadCount > 0 && (
              <Button variant="secondary" onClick={handleMarkAllRead} icon={<Check size={13} />}>
                MARK ALL READ
              </Button>
            )}
            <Button variant="ghost" onClick={fetchMessages} icon={<RefreshCw size={13} />}>
              REFRESH
            </Button>
          </div>
        }
      />

      <AdminTable
        columns={columns}
        data={displayedMessages}
        searchKeys={["name", "email", "subject", "message"]}
        searchPlaceholder="Search messages by sender, email, subject..."
        filterTabs={filterTabs}
        activeFilterTab={filterTab}
        onFilterTabChange={setFilterTab}
        keyExtractor={(item) => item.id}
        emptyMessage="No contact messages received in this filter."
        exportFilename="contact-inquiries"
        actions={(item) => (
          <div className="flex items-center gap-1">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => handleOpenMessage(item)}
              icon={<MailOpen size={11} />}
            >
              VIEW
            </Button>
            <Button
              variant="danger"
              size="sm"
              onClick={() => setDeleteTargetId(item.id)}
              icon={<Trash2 size={11} />}
            >
              DEL
            </Button>
          </div>
        )}
      />

      {/* Message Detail Modal */}
      {selectedMessage && (
        <AdminModal
          isOpen={!!selectedMessage}
          onClose={() => setSelectedMessage(null)}
          title="Transmission Details"
          subtitle={`Received on ${new Date(selectedMessage.createdAt).toLocaleString()}`}
          badge="INCOMING MESSAGE"
          maxWidth="2xl"
          footer={
            <div className="w-full flex items-center justify-between">
              <Button
                variant="danger"
                size="sm"
                onClick={() => setDeleteTargetId(selectedMessage.id)}
                icon={<Trash2 size={12} />}
              >
                DELETE TRANSMISSION
              </Button>

              <div className="flex items-center gap-2">
                <a
                  href={`mailto:${selectedMessage.email}?subject=${encodeURIComponent(`Re: ${selectedMessage.subject || "Portfolio Inquiry"}`)}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#121212] text-[#FAF8F5] font-mono text-[11px] font-bold tracking-wider uppercase rounded-xs hover:bg-[#2D2A26] transition-colors"
                >
                  <Reply size={13} />
                  <span>REPLY VIA EMAIL</span>
                </a>
              </div>
            </div>
          }
        >
          <div className="space-y-4 font-mono text-[12px]">
            <div className="p-3.5 bg-[#FAF8F5] dark:bg-[#141416] border border-[#121212]/20 dark:border-[#383530] space-y-2 rounded-xs">
              <div className="flex justify-between items-center border-b border-[#121212]/10 dark:border-[#383530] pb-1.5">
                <span className="text-[#6B655D] dark:text-[#9A9188] text-[10.5px]">SENDER:</span>
                <span className="font-bold text-[#121212] dark:text-[#FAF8F5] text-[13px]">{selectedMessage.name}</span>
              </div>
              <div className="flex justify-between items-center border-b border-[#121212]/10 dark:border-[#383530] pb-1.5">
                <span className="text-[#6B655D] dark:text-[#9A9188] text-[10.5px]">EMAIL:</span>
                <span className="font-bold text-[#121212] dark:text-[#FAF8F5] select-all">{selectedMessage.email}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#6B655D] dark:text-[#9A9188] text-[10.5px]">SUBJECT:</span>
                <span className="font-bold text-[#121212] dark:text-[#FAF8F5]">{selectedMessage.subject || "N/A"}</span>
              </div>
            </div>

            <div className="p-4 bg-[#FAF8F5] dark:bg-[#141416] border border-[#121212]/20 dark:border-[#383530] space-y-2 rounded-xs">
              <span className="text-[10px] font-bold text-[#6B655D] dark:text-[#9A9188] tracking-wider uppercase block">
                MESSAGE BODY:
              </span>
              <p className="font-sans text-[13.5px] text-[#2D2A26] dark:text-[#EAE4DC] leading-relaxed whitespace-pre-wrap">
                {selectedMessage.message}
              </p>
            </div>
          </div>
        </AdminModal>
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={!!deleteTargetId}
        onClose={() => setDeleteTargetId(null)}
        onConfirm={handleConfirmDelete}
        title="Delete Transmission"
        message="Are you sure you want to permanently delete this contact inquiry? This action cannot be reversed."
      />
    </AdminLayout>
  );
}
