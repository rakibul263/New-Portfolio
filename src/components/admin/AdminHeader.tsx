"use client";

import React, { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import {
  Menu,
  LogOut,
  Clock,
  KeyRound,
  Search,
  ExternalLink,
  RefreshCw,
  Sparkles,
  Sun,
  Moon,
} from "lucide-react";
import { AdminModal } from "./AdminModal";
import { FormField, TextInput, Button } from "./FormControls";
import { useToast } from "./AdminToast";
import { CommandPalette } from "./CommandPalette";
import { useTheme } from "@/context/ThemeContext";

interface AdminHeaderProps {
  onToggleMobileMenu: () => void;
}

export const AdminHeader: React.FC<AdminHeaderProps> = ({ onToggleMobileMenu }) => {
  const router = useRouter();
  const pathname = usePathname();
  const { success, error } = useToast();
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  const [localTime, setLocalTime] = useState("");
  const [passwordModalOpen, setPasswordModalOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [submittingPassword, setSubmittingPassword] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  // Global Cmd+K / Ctrl+K listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Time ticker
  useEffect(() => {
    const updateTime = () => {
      try {
        const now = new Date();
        const timeStr = new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Dhaka",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        }).format(now);
        setLocalTime(timeStr);
      } catch {
        setLocalTime("");
      }
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleManualSync = async () => {
    setRefreshing(true);
    try {
      await fetch("/api/content", { cache: "no-store" });
      router.refresh();
      success("CMS Cache Synchronized.");
    } catch {
      error("Sync check failed.");
    } finally {
      setTimeout(() => setRefreshing(false), 500);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/auth/logout", { method: "POST" });
      success("Logged out successfully.");
      router.push("/admin/login");
      router.refresh();
    } catch {
      router.push("/admin/login");
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      error("New passwords do not match.");
      return;
    }
    if (newPassword.length < 6) {
      error("Password must be at least 6 characters.");
      return;
    }

    setSubmittingPassword(true);
    try {
      const res = await fetch("/api/admin/auth/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || "Failed to change password.");
      }
      success("Password updated successfully.");
      setPasswordModalOpen(false);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err: any) {
      error(err.message || "Failed to change password.");
    } finally {
      setSubmittingPassword(false);
    }
  };

  // Convert pathname to breadcrumb label
  const breadcrumb = pathname
    .replace("/admin", "")
    .replace("/", "")
    .replace("-", " ")
    .toUpperCase() || "DASHBOARD";

  return (
    <>
      <header className="sticky top-0 z-30 w-full h-14 bg-[#FAF8F5]/95 dark:bg-[#141416]/95 backdrop-blur-xs border-b border-[#121212] dark:border-[#383530] px-4 sm:px-6 flex items-center justify-between transition-colors duration-300">
        {/* Left: Mobile Menu & Breadcrumbs */}
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleMobileMenu}
            className="p-1.5 border border-[#121212] dark:border-[#383530] bg-[#F5F0EE] dark:bg-[#18181A] lg:hidden text-[#121212] dark:text-[#FAF8F5] cursor-pointer"
            aria-label="Toggle Navigation"
          >
            <Menu size={18} />
          </button>

          <div className="flex items-center gap-2 text-[11px] font-mono">
            <span className="text-[#8A8178] dark:text-[#9A9188] hidden sm:inline">CMS</span>
            <span className="text-[#8A8178] dark:text-[#9A9188] hidden sm:inline">/</span>
            <span className="font-bold text-[#121212] dark:text-[#FAF8F5] tracking-widest">{breadcrumb}</span>
          </div>

          {/* Quick Search Shortcut Trigger */}
          <button
            onClick={() => setCommandPaletteOpen(true)}
            className="hidden md:flex items-center gap-2 px-2.5 py-1 bg-[#F5F0EE] dark:bg-[#18181A] border border-[#121212]/20 dark:border-[#383530] hover:border-[#121212] dark:hover:border-[#FAF8F5] text-[11px] font-mono text-[#6B655D] dark:text-[#C5BEB4] hover:text-[#121212] dark:hover:text-[#FAF8F5] transition-colors rounded-xs ml-2 cursor-pointer"
          >
            <Search size={12} />
            <span>Search sections...</span>
            <kbd className="px-1 py-0.2 bg-[#FAF8F5] dark:bg-[#252528] border border-[#121212]/20 dark:border-[#383530] text-[9px] font-bold rounded-xs">
              ⌘K
            </kbd>
          </button>
        </div>

        {/* Right: Telemetry, Clock & Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Live Clock */}
          {localTime && (
            <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 bg-[#F5F0EE] dark:bg-[#18181A] border border-[#121212]/15 dark:border-[#383530] text-[10.5px] font-mono text-[#554F47] dark:text-[#C5BEB4]">
              <Clock size={11} className="text-[#16A34A] dark:text-[#4ADE80]" />
              <span>{localTime} (UTC+6)</span>
            </div>
          )}

          {/* Theme Switcher Button */}
          <button
            onClick={toggleTheme}
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            aria-label="Toggle Theme"
            className="flex items-center gap-1.5 px-2.5 py-1 border border-[#121212]/20 dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] hover:bg-[#121212] hover:text-[#FAF8F5] dark:hover:bg-[#FAF8F5] dark:hover:text-[#121212] text-[#121212] dark:text-[#FAF8F5] font-mono text-[10px] font-bold tracking-wider uppercase transition-colors rounded-xs cursor-pointer shadow-2xs"
          >
            {isDark ? (
              <>
                <Moon size={12} className="text-[#D4AF37]" />
                <span className="hidden sm:inline">NOIR</span>
              </>
            ) : (
              <>
                <Sun size={12} className="text-[#B8860B]" />
                <span className="hidden sm:inline">LIGHT</span>
              </>
            )}
          </button>

          {/* Sync Trigger */}
          <button
            onClick={handleManualSync}
            title="Refresh and sync data"
            className="p-1.5 border border-[#121212]/20 dark:border-[#383530] hover:border-[#121212] dark:hover:border-[#FAF8F5] bg-[#FAF8F5] dark:bg-[#18181A] text-[#121212] dark:text-[#FAF8F5] transition-colors rounded-xs cursor-pointer"
          >
            <RefreshCw size={14} className={refreshing ? "animate-spin text-[#16A34A]" : ""} />
          </button>

          {/* Live View Shortcut */}
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#16A34A]/10 border border-[#16A34A]/30 hover:bg-[#16A34A]/20 text-[10px] font-mono font-bold text-[#16A34A] dark:text-[#4ADE80] transition-colors rounded-xs"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] dark:bg-[#4ADE80] animate-pulse" />
            <span>LIVE VIEW</span>
            <ExternalLink size={10} />
          </a>

          {/* Change Password Trigger */}
          <button
            onClick={() => setPasswordModalOpen(true)}
            className="p-1.5 border border-[#121212]/20 dark:border-[#383530] hover:border-[#121212] dark:hover:border-[#FAF8F5] bg-[#FAF8F5] dark:bg-[#18181A] text-[#121212] dark:text-[#FAF8F5] transition-colors rounded-xs cursor-pointer"
            title="Change Admin Password"
          >
            <KeyRound size={14} />
          </button>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#121212] dark:bg-[#FAF8F5] hover:bg-[#2D2A26] dark:hover:bg-[#EAE4DC] text-[#FAF8F5] dark:text-[#121212] font-mono text-[10.5px] font-bold tracking-wider uppercase transition-colors rounded-xs cursor-pointer shadow-xs"
          >
            <LogOut size={12} />
            <span className="hidden sm:inline">LOGOUT</span>
          </button>
        </div>
      </header>

      {/* Command Palette */}
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
      />

      {/* Change Password Modal */}
      <AdminModal
        isOpen={passwordModalOpen}
        onClose={() => setPasswordModalOpen(false)}
        title="Change Admin Password"
        subtitle="Update your administrator credentials"
        badge="SECURITY"
      >
        <form onSubmit={handleChangePassword} className="space-y-4">
          <FormField label="Current Password" required>
            <TextInput
              type="password"
              required
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Enter current password..."
            />
          </FormField>

          <FormField label="New Password (min 6 chars)" required>
            <TextInput
              type="password"
              required
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Enter new password..."
            />
          </FormField>

          <FormField label="Confirm New Password" required>
            <TextInput
              type="password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm new password..."
            />
          </FormField>

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#121212]/15">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setPasswordModalOpen(false)}
            >
              CANCEL
            </Button>
            <Button type="submit" variant="primary" loading={submittingPassword}>
              UPDATE PASSWORD
            </Button>
          </div>
        </form>
      </AdminModal>
    </>
  );
};
