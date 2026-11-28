"use client";

import React, { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  MessageSquare,
  X,
  ExternalLink,
  Check,
  CheckCheck,
  Clock,
  User,
  ShieldCheck,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { ContactMessage } from "@/types/cms";
import { useTheme } from "@/context/ThemeContext";

function formatTimeAgo(isoString: string): string {
  try {
    const diffMs = Date.now() - new Date(isoString).getTime();
    const diffSec = Math.floor(diffMs / 1000);
    if (diffSec < 60) return "Just now";
    const diffMin = Math.floor(diffSec / 60);
    if (diffMin < 60) return `${diffMin}m ago`;
    const diffHours = Math.floor(diffMin / 60);
    if (diffHours < 24) return `${diffHours}h ago`;
    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays}d ago`;
  } catch {
    return "Recently";
  }
}

export const FloatingMessageNotification: React.FC = () => {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin") && pathname !== "/admin/login";

  const { theme } = useTheme();
  const isDark = theme === "dark";

  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [latestToast, setLatestToast] = useState<ContactMessage | null>(null);
  const [expandedMessageId, setExpandedMessageId] = useState<string | null>(null);
  const prevCountRef = useRef<number>(0);
  const hasInitializedRef = useRef<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const fetchNotificationStats = async () => {
    try {
      const res = await fetch("/api/contact", { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      const recent: ContactMessage[] = data.recentMessages || [];
      const unread: number = data.unreadCount || 0;

      // Check if a new unread message arrived to trigger toast
      if (hasInitializedRef.current && recent.length > 0 && unread > prevCountRef.current) {
        const newest = recent[0];
        if (!newest.isRead) {
          setLatestToast(newest);
        }
      }

      hasInitializedRef.current = true;
      prevCountRef.current = unread;
      setMessages(recent);
      setUnreadCount(unread);
    } catch {
      // Silently ignore background polling errors
    }
  };

  useEffect(() => {
    if (!isAdmin) return;

    fetchNotificationStats();

    // High-efficiency polling (every 25 seconds when tab is active)
    const interval = setInterval(() => {
      if (typeof document !== "undefined" && !document.hidden) {
        fetchNotificationStats();
      }
    }, 25000);

    // Instant refresh when user returns to tab
    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        fetchNotificationStats();
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);

    // Event listener for immediate local transmissions
    const handleNewMessage = () => {
      fetchNotificationStats();
    };

    window.addEventListener("new-message-received", handleNewMessage);

    // Click outside to close popup
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      clearInterval(interval);
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("new-message-received", handleNewMessage);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isAdmin]);

  // Auto-hide toast after 7 seconds
  useEffect(() => {
    if (latestToast) {
      const timer = setTimeout(() => {
        setLatestToast(null);
      }, 7000);
      return () => clearTimeout(timer);
    }
  }, [latestToast]);

  const handleMarkAsRead = async (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    try {
      await fetch("/api/contact", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      setMessages((prev) =>
        prev.map((m) => (m.id === id ? { ...m, isRead: true } : m))
      );
      setUnreadCount((c) => Math.max(0, c - 1));
      if (latestToast?.id === id) setLatestToast(null);
    } catch {
      // Ignore
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await fetch("/api/contact", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ markAllRead: true }),
      });
      setMessages((prev) => prev.map((m) => ({ ...m, isRead: true })));
      setUnreadCount(0);
      setLatestToast(null);
    } catch {
      // Ignore
    }
  };

  if (!isAdmin) {
    return null;
  }

  return (
    <div ref={containerRef} className="fixed bottom-5 right-5 z-50 select-none">
      {/* ── 1. POPUP INBOX DRAWER (Appears above the icon on bottom-right) ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.94 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="absolute bottom-14 right-0 w-[320px] sm:w-[380px] max-h-[480px] bg-[#FAF8F5] dark:bg-[#18181A] border-2 border-[#121212] dark:border-[#383530] shadow-[0_12px_40px_rgba(0,0,0,0.22),4px_4px_0px_#121212] dark:shadow-[0_12px_50px_rgba(0,0,0,0.8),4px_4px_0px_#000000] flex flex-col overflow-hidden text-[#121212] dark:text-[#FAF8F5]"
          >
            {/* Header */}
            <div className="p-3.5 bg-[#F5F0EE] dark:bg-[#141416] border-b border-[#121212]/15 dark:border-[#383530] flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 rounded-xs bg-[#121212] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#121212] flex items-center justify-center">
                  <Mail size={13} />
                </div>
                <div>
                  <h4 className="font-mono text-[11.5px] font-bold tracking-[0.16em] uppercase leading-none">
                    Direct Transmissions
                  </h4>
                  <span className="font-mono text-[9.5px] text-[#6B655D] dark:text-[#9A9188]">
                    {unreadCount > 0 ? `${unreadCount} Unread Inquiry` : "Inbox Synchronized"}
                  </span>
                </div>
              </div>

              <div className="flex items-center space-x-1.5">
                {unreadCount > 0 && (
                  <button
                    onClick={handleMarkAllRead}
                    className="p-1 px-2 text-[9.5px] font-mono font-bold bg-[#121212]/10 dark:bg-[#FAF8F5]/10 hover:bg-[#121212]/20 dark:hover:bg-[#FAF8F5]/20 text-[#121212] dark:text-[#FAF8F5] rounded-xs cursor-pointer transition-colors"
                    title="Mark all as read"
                  >
                    Read All
                  </button>
                )}
                <button
                  onClick={() => setIsOpen(false)}
                  aria-label="Close notification panel"
                  className="p-1 text-[#6B655D] dark:text-[#9A9188] hover:text-[#121212] dark:hover:text-[#FAF8F5] cursor-pointer transition-colors"
                >
                  <X size={15} />
                </button>
              </div>
            </div>

            {/* Message List */}
            <div className="overflow-y-auto max-h-[320px] p-2 space-y-2 divide-y divide-[#121212]/10 dark:divide-[#383530]/50">
              {messages.length === 0 ? (
                <div className="py-10 px-4 text-center space-y-2">
                  <MessageSquare size={24} className="mx-auto text-[#8A8178] dark:text-[#9A9188] opacity-60" />
                  <p className="font-mono text-[11px] font-bold text-[#121212] dark:text-[#FAF8F5] uppercase tracking-wider">
                    No Transmissions Yet
                  </p>
                  <p className="font-sans text-[11px] text-[#6B655D] dark:text-[#9A9188] max-w-xs mx-auto">
                    Messages submitted via the contact form will notify you here in real-time.
                  </p>
                </div>
              ) : (
                messages.map((msg) => {
                  const isExpanded = expandedMessageId === msg.id;
                  return (
                    <div
                      key={msg.id}
                      onClick={() => {
                        setExpandedMessageId(isExpanded ? null : msg.id);
                        if (!msg.isRead) handleMarkAsRead(msg.id);
                      }}
                      className={`p-2.5 transition-all cursor-pointer rounded-xs ${
                        !msg.isRead
                          ? "bg-[#FAF8F5] dark:bg-[#202024] border-l-2 border-[#D4AF37]"
                          : "hover:bg-[#F5F0EE] dark:hover:bg-[#1D1D20]"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center space-x-2 truncate">
                          <span className="w-1.5 h-1.5 rounded-full shrink-0 bg-[#D4AF37]" style={{ opacity: msg.isRead ? 0.3 : 1 }} />
                          <span className="font-mono text-[11px] font-bold text-[#121212] dark:text-[#FAF8F5] truncate">
                            {msg.name}
                          </span>
                          {!msg.isRead && (
                            <span className="px-1.5 py-0.2 bg-[#D4AF37]/20 text-[#B8860B] dark:text-[#D4AF37] font-mono text-[8.5px] font-bold rounded-2xs uppercase">
                              NEW
                            </span>
                          )}
                        </div>
                        <span className="font-mono text-[9px] text-[#8A8178] dark:text-[#9A9188] shrink-0">
                          {formatTimeAgo(msg.createdAt)}
                        </span>
                      </div>

                      <div className="mt-1 font-mono text-[10px] text-[#6B655D] dark:text-[#9A9188] truncate">
                        {msg.email}
                      </div>

                      {msg.subject && (
                        <div className="mt-0.5 font-sans text-[11px] font-semibold text-[#121212] dark:text-[#FAF8F5] truncate">
                          {msg.subject}
                        </div>
                      )}

                      <p
                        className={`mt-1 font-sans text-[11px] text-[#554F47] dark:text-[#C5BEB4] leading-relaxed ${
                          isExpanded ? "whitespace-pre-wrap" : "line-clamp-2"
                        }`}
                      >
                        {msg.message}
                      </p>

                      <div className="mt-2 flex items-center justify-between pt-1 border-t border-[#121212]/5 dark:border-[#383530]/30 text-[9.5px] font-mono">
                        <span className="text-[#8A8178] dark:text-[#9A9188]">
                          {isExpanded ? "Click to collapse" : "Click to expand details"}
                        </span>
                        {!msg.isRead && (
                          <button
                            onClick={(e) => handleMarkAsRead(msg.id, e)}
                            className="text-[#B8860B] dark:text-[#D4AF37] font-bold hover:underline"
                          >
                            Mark as read
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer Control Center Link */}
            <div className="p-2.5 bg-[#F5F0EE] dark:bg-[#141416] border-t border-[#121212]/15 dark:border-[#383530] flex items-center justify-between text-[10.5px] font-mono">
              <span className="flex items-center gap-1 text-[#6B655D] dark:text-[#9A9188]">
                <ShieldCheck size={11} className="text-[#16A34A] dark:text-[#4ADE80]" />
                <span>DIRECT RELAY</span>
              </span>

              <a
                href="/admin/messages"
                className="font-bold text-[#121212] dark:text-[#FAF8F5] hover:text-[#B8860B] dark:hover:text-[#D4AF37] flex items-center gap-1 hover:underline"
              >
                <span>Control Center</span>
                <ChevronRight size={12} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── 2. TOAST NOTIFICATION POPUP (Triggered when new message arrives) ── */}
      <AnimatePresence>
        {latestToast && !isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            onClick={() => {
              setIsOpen(true);
              setLatestToast(null);
            }}
            className="absolute bottom-14 right-0 w-[290px] sm:w-[320px] bg-[#121212] text-[#FAF8F5] p-3 border border-[#D4AF37] shadow-[0_10px_30px_rgba(0,0,0,0.5)] cursor-pointer rounded-xs group"
          >
            <div className="flex items-center justify-between mb-1 pb-1 border-b border-white/10">
              <div className="flex items-center space-x-1.5 text-[10px] font-mono text-[#D4AF37] font-bold uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse" />
                <span>NEW TRANSMISSION</span>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setLatestToast(null);
                }}
                aria-label="Dismiss transmission alert"
                className="text-white/60 hover:text-white"
              >
                <X size={12} />
              </button>
            </div>

            <div className="space-y-0.5">
              <div className="font-mono text-[11px] font-bold truncate">
                {latestToast.name}{" "}
                <span className="text-[9.5px] opacity-70 font-normal">({latestToast.email})</span>
              </div>
              <p className="font-sans text-[11px] text-[#C5BEB4] line-clamp-2 leading-tight">
                {latestToast.message}
              </p>
            </div>

            <div className="mt-2 flex items-center justify-between text-[9px] font-mono text-[#D4AF37]">
              <span>Click to open inbox</span>
              <ChevronRight size={11} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── 3. FLOATING MAIN BUTTON (Bottom Left) ── */}
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Direct Transmissions & Messages"
        title="Direct Transmissions & Messages"
        className={`relative flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-xs border-2 shadow-lg transition-colors duration-300 cursor-pointer ${
          isOpen
            ? "bg-[#121212] text-[#FAF8F5] border-[#D4AF37] dark:bg-[#FAF8F5] dark:text-[#121212]"
            : unreadCount > 0
            ? "bg-[#18181A] text-[#D4AF37] border-[#D4AF37] shadow-[0_0_20px_rgba(212,175,55,0.4)]"
            : "bg-[#FAF8F5] dark:bg-[#18181A] text-[#121212] dark:text-[#FAF8F5] border-[#121212] dark:border-[#383530] hover:border-[#D4AF37] dark:hover:border-[#D4AF37]"
        }`}
      >
        {/* Unread Counter Badge */}
        {unreadCount > 0 && (
          <>
            <span className="absolute -top-1.5 -right-1.5 flex items-center justify-center min-w-[18px] h-[18px] px-1 bg-[#EF4444] text-white font-mono text-[9.5px] font-bold rounded-full border border-white shadow-xs z-10">
              {unreadCount > 9 ? "9+" : unreadCount}
            </span>
            {/* Glowing Pulse Ring around badge */}
            <span className="absolute -top-1.5 -right-1.5 w-[18px] h-[18px] rounded-full bg-[#EF4444] animate-ping opacity-60 pointer-events-none" />
          </>
        )}

        {/* Floating Message Icon */}
        <MessageSquare size={19} className={unreadCount > 0 ? "text-[#D4AF37]" : "currentColor"} />
      </motion.button>
    </div>
  );
};
