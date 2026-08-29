"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Lock, Key, ArrowRight, ShieldCheck } from "lucide-react";
import { CornerFlourish } from "@/components/CornerFlourish";
import { useToast } from "@/components/admin/AdminToast";
import { Button, FormField, TextInput } from "@/components/admin/FormControls";

export default function AdminLoginPage() {
  const router = useRouter();
  const { success, error } = useToast();

  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setLoading(true);

    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      const data = await res.json();

      if (!res.ok || data.error) {
        throw new Error(data.error || "Authentication failed.");
      }

      success("Access authorized. Redirecting to control center...");
      setTimeout(() => {
        router.push("/admin/dashboard");
        router.refresh();
      }, 400);
    } catch (err: any) {
      setErrorMessage(err.message || "Invalid security password.");
      error(err.message || "Invalid security password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-screen overflow-hidden flex items-center justify-center bg-[#EBE4DE] dark:bg-[#0B0B0C] p-4 relative select-none transition-colors duration-300">
      {/* Background Dot Grid */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#121212 1px, transparent 1px)",
          backgroundSize: "16px 16px",
        }}
      />

      {/* Main Vintage Blueprint Login Box */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative w-full max-w-md bg-[#FAF8F5] dark:bg-[#18181A] border-2 border-[#121212] dark:border-[#383530] p-7 sm:p-9 shadow-[0_0_50px_rgba(18,18,18,0.12),4px_4px_0px_#121212] dark:shadow-[0_0_50px_rgba(0,0,0,0.6),4px_4px_0px_#000000] transition-colors duration-300"
      >
        {/* Stationary Corner Flourishes */}
        <div className="absolute -top-[1px] -left-[1px] z-20 pointer-events-none">
          <CornerFlourish position="top-left" size={36} />
        </div>
        <div className="absolute -top-[1px] -right-[1px] z-20 pointer-events-none">
          <CornerFlourish position="top-right" size={36} />
        </div>
        <div className="absolute -bottom-[1px] -left-[1px] z-20 pointer-events-none">
          <CornerFlourish position="bottom-left" size={36} />
        </div>
        <div className="absolute -bottom-[1px] -right-[1px] z-20 pointer-events-none">
          <CornerFlourish position="bottom-right" size={36} />
        </div>

        {/* Top Header */}
        <div className="text-center space-y-2 mb-6 border-b border-[#121212]/20 dark:border-[#383530] pb-5">
          <div className="inline-flex items-center space-x-1.5 px-3 py-0.5 bg-[#121212] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#121212] text-[10px] font-mono font-bold tracking-[0.22em] uppercase rounded-xs">
            <Lock size={11} />
            <span>PORTFOLIO // CMS ACCESS</span>
          </div>

          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#121212] dark:text-[#FAF8F5] tracking-tight">
            Control Center
          </h1>
          <p className="font-sans text-[12.5px] text-[#6B655D] dark:text-[#C5BEB4]">
            Enter your admin master password to access the control center.
          </p>
        </div>

        {/* Inline Error */}
        {errorMessage && (
          <div className="mb-4 p-3 bg-red-50 dark:bg-red-950/40 border border-red-500/30 text-red-700 dark:text-red-400 text-[12px] font-mono rounded-xs">
            {errorMessage}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <FormField label="Admin Master Password" required>
            <div className="relative">
              <Key
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8A8178] dark:text-[#9A9188]"
              />
              <TextInput
                type="password"
                required
                autoFocus
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password..."
                className="pl-9 font-mono"
              />
            </div>
          </FormField>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            loading={loading}
            icon={<ArrowRight size={14} />}
            className="w-full mt-3"
          >
            AUTHENTICATE &amp; ENTER
          </Button>
        </form>

        {/* Footer info */}
        <div className="mt-6 pt-4 border-t border-dotted border-[#121212]/20 dark:border-[#383530] flex items-center justify-between text-[9.5px] font-mono text-[#8A8178] dark:text-[#9A9188] uppercase">
          <span className="flex items-center gap-1">
            <ShieldCheck size={11} className="text-[#16A34A] dark:text-[#4ADE80]" />
            <span>ENCRYPTED SESSION</span>
          </span>
          <a
            href="/"
            className="hover:text-[#121212] dark:hover:text-[#FAF8F5] transition-colors underline font-bold"
          >
            ← Back to website
          </a>
        </div>
      </motion.div>
    </div>
  );
}
