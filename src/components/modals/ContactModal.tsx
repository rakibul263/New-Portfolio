"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, MapPin, Clock, Copy, Check, Send, Sparkles, ExternalLink } from "lucide-react";
import confetti from "canvas-confetti";
import { CornerFlourish } from "../CornerFlourish";
import { usePortfolioData } from "@/context/PortfolioDataContext";
import { WhatsAppIcon, TelegramIcon } from "@/components/SocialLinksStrip";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const { data } = usePortfolioData();
  const emailAddress = data.profile.email || "rakibulhasanshuvo206@gmail.com";
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          subject: form.subject || "Direct Modal Transmission",
          message: form.message,
        }),
      });

      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || "Transmission failed.");
      }

      setSubmitted(true);
      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("new-message-received"));
      }

      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#121212", "#767064", "#3D3934", "#D4AF37"],
      });

      setForm({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => {
        setSubmitted(false);
        onClose();
      }, 2800);
    } catch (err: any) {
      setFormError(err.message || "Failed to transmit message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#121212]/70 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-3xl max-h-[90vh] bg-[#F5F0EE] dark:bg-[#141416] border border-[#121212] dark:border-[#383530] shadow-2xl overflow-hidden flex flex-col transition-colors duration-300"
        >
          {/* Corner Flourishes */}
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

          {/* Modal Header */}
          <div className="w-full border-b border-[#121212] dark:border-[#383530] px-6 py-4 flex items-center justify-between bg-[#FAF8F5] dark:bg-[#18181A] transition-colors duration-300">
            <div className="flex items-center space-x-3">
              <span className="font-mono text-[12.5px] sm:text-[13.5px] font-bold tracking-[0.22em] text-[#121212] dark:text-[#FAF8F5] uppercase">
                06. CONTACT // INITIATE TRANSMISSION
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 border border-[#121212] dark:border-[#383530] bg-[#F5F0EE] dark:bg-[#141416] hover:bg-[#121212] hover:text-[#FAF8F5] dark:hover:bg-[#FAF8F5] dark:hover:text-[#121212] text-[#121212] dark:text-[#FAF8F5] transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X size={18} />
            </button>
          </div>

          {/* Modal Body */}
          <div className="flex-1 overflow-y-auto p-6 sm:p-7">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 flex flex-col items-center justify-center text-center space-y-3"
              >
                <div className="w-14 h-14 rounded-full border border-[#121212] dark:border-[#D4AF37] bg-[#FAF8F5] dark:bg-[#18181A] flex items-center justify-center">
                  <Check size={28} className="text-[#121212] dark:text-[#D4AF37]" />
                </div>
                <h4 className="font-mono text-[16px] font-bold tracking-[0.2em] text-[#121212] dark:text-[#FAF8F5] uppercase">
                  TRANSMISSION RECEIVED
                </h4>
                <p className="text-[13px] font-sans text-[#2D2A26] dark:text-[#C5BEB4] max-w-sm">
                  Thank you for reaching out. I will respond to your message within 24 hours.
                </p>
              </motion.div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-5 gap-7">
                {/* Left Info Column */}
                <div className="md:col-span-2 space-y-5 border-b md:border-b-0 md:border-r border-[#D5CEBE] dark:border-[#383530] pb-6 md:pb-0 md:pr-6">
                  <div>
                    <h5 className="font-mono text-[12px] sm:text-[13px] font-bold tracking-[0.16em] text-[#121212] dark:text-[#FAF8F5] mb-1.5 uppercase">
                      DIRECT CHANNELS
                    </h5>
                    <p className="text-[12.5px] font-sans text-[#6B655D] dark:text-[#C5BEB4] leading-relaxed">
                      Available for full-time roles, contract engineering, and architectural consultation.
                    </p>
                  </div>

                    <div className="space-y-2 pt-2 font-mono text-[11.5px]">
                      {/* Email */}
                      <div className="flex items-center justify-between p-2.5 border border-[#121212] dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] text-[#121212] dark:text-[#FAF8F5]">
                        <div className="flex items-center space-x-2 truncate">
                          <Mail size={14} className="shrink-0 text-[#121212] dark:text-[#D4AF37]" />
                          <span className="truncate text-[11.5px]">{emailAddress}</span>
                        </div>
                        <button
                          onClick={handleCopyEmail}
                          className="p-1 hover:bg-[#EAE4D9] dark:hover:bg-[#252528] rounded shrink-0 cursor-pointer ml-1"
                          title="Copy Email"
                        >
                          {copied ? <Check size={13} className="text-green-500" /> : <Copy size={13} className="text-[#121212] dark:text-[#FAF8F5]" />}
                        </button>
                      </div>

                      {/* WhatsApp */}
                      <a
                        href="https://wa.me/8801521711716"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-2.5 border border-[#121212] dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] text-[#121212] dark:text-[#FAF8F5] hover:border-[#25D366] dark:hover:border-[#25D366] hover:bg-[#F5F0EE] dark:hover:bg-[#222226] transition-all group cursor-pointer"
                      >
                        <div className="flex items-center space-x-2 truncate">
                          <WhatsAppIcon size={14} className="shrink-0 text-[#25D366]" />
                          <span className="truncate font-semibold text-[11.5px]">+880 1521 711716</span>
                          <span className="text-[9px] px-1.5 py-0.2 bg-[#25D366]/10 text-[#25D366] font-bold rounded-xs uppercase tracking-wider">WhatsApp</span>
                        </div>
                        <ExternalLink size={12} className="text-[#6B655D] dark:text-[#9A9188] group-hover:text-[#25D366] group-hover:translate-x-0.5 transition-all shrink-0 ml-1" />
                      </a>

                      {/* Telegram */}
                      <a
                        href="https://t.me/+8801521711716"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-2.5 border border-[#121212] dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] text-[#121212] dark:text-[#FAF8F5] hover:border-[#229ED9] dark:hover:border-[#229ED9] hover:bg-[#F5F0EE] dark:hover:bg-[#222226] transition-all group cursor-pointer"
                      >
                        <div className="flex items-center space-x-2 truncate">
                          <TelegramIcon size={14} className="shrink-0 text-[#229ED9]" />
                          <span className="truncate font-semibold text-[11.5px]">+880 1521 711716</span>
                          <span className="text-[9px] px-1.5 py-0.2 bg-[#229ED9]/10 text-[#229ED9] font-bold rounded-xs uppercase tracking-wider">Telegram</span>
                        </div>
                        <ExternalLink size={12} className="text-[#6B655D] dark:text-[#9A9188] group-hover:text-[#229ED9] group-hover:translate-x-0.5 transition-all shrink-0 ml-1" />
                      </a>

                      {/* Location */}
                      <div className="flex items-center space-x-2 p-2.5 border border-[#D5CEBE] dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] text-[#121212] dark:text-[#FAF8F5] text-[11.5px]">
                        <MapPin size={14} className="shrink-0 text-[#121212] dark:text-[#D4AF37]" />
                        <span>Available Worldwide (Remote)</span>
                      </div>

                      {/* Timezone */}
                      <div className="flex items-center space-x-2 p-2.5 border border-[#D5CEBE] dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] text-[#121212] dark:text-[#FAF8F5] text-[11.5px]">
                        <Clock size={14} className="shrink-0 text-[#121212] dark:text-[#D4AF37]" />
                        <span>Timezone: UTC+6 (Flexible)</span>
                      </div>
                    </div>
                </div>

                {/* Right Form Column */}
                <form onSubmit={handleSubmit} className="md:col-span-3 space-y-4">
                  <div>
                    <label className="block font-mono text-[11px] sm:text-[12px] font-bold tracking-[0.14em] uppercase text-[#121212] dark:text-[#FAF8F5] mb-1">
                      YOUR NAME *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. Alex Vance"
                      className="w-full border border-[#121212] dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] text-[#121212] dark:text-[#FAF8F5] placeholder-[#767064] dark:placeholder-[#9A9188] px-3.5 py-2.5 text-[13px] font-sans font-medium focus:outline-none focus:ring-1 focus:ring-[#121212] dark:focus:ring-[#D4AF37]"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[11px] sm:text-[12px] font-bold tracking-[0.14em] uppercase text-[#121212] dark:text-[#FAF8F5] mb-1">
                      YOUR EMAIL *
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="alex@company.com"
                      className="w-full border border-[#121212] dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] text-[#121212] dark:text-[#FAF8F5] placeholder-[#767064] dark:placeholder-[#9A9188] px-3.5 py-2.5 text-[13px] font-sans font-medium focus:outline-none focus:ring-1 focus:ring-[#121212] dark:focus:ring-[#D4AF37]"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[11px] sm:text-[12px] font-bold tracking-[0.14em] uppercase text-[#121212] dark:text-[#FAF8F5] mb-1">
                      PROJECT / SUBJECT
                    </label>
                    <input
                      type="text"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      placeholder="Web Application / Contract / Consulting"
                      className="w-full border border-[#121212] dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] text-[#121212] dark:text-[#FAF8F5] placeholder-[#767064] dark:placeholder-[#9A9188] px-3.5 py-2.5 text-[13px] font-sans font-medium focus:outline-none focus:ring-1 focus:ring-[#121212] dark:focus:ring-[#D4AF37]"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[11px] sm:text-[12px] font-bold tracking-[0.14em] uppercase text-[#121212] dark:text-[#FAF8F5] mb-1">
                      MESSAGE / REQUIREMENTS *
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell me about your product, timeline, and goals..."
                      className="w-full border border-[#121212] dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] text-[#121212] dark:text-[#FAF8F5] placeholder-[#767064] dark:placeholder-[#9A9188] px-3.5 py-2.5 text-[13px] font-sans font-medium focus:outline-none focus:ring-1 focus:ring-[#121212] dark:focus:ring-[#D4AF37] resize-none"
                    />
                  </div>

                  {formError && (
                    <div className="p-2.5 bg-red-50 dark:bg-red-950/40 border border-red-500/30 text-red-700 dark:text-red-400 text-[11.5px] font-mono">
                      {formError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 bg-[#121212] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#121212] hover:bg-[#2D2A26] dark:hover:bg-[#EAE4DC] font-mono text-[12.5px] sm:text-[13.5px] font-bold tracking-[0.2em] uppercase rounded-[2px] cursor-pointer transition-colors flex items-center justify-center space-x-2 shadow-xs disabled:opacity-60"
                  >
                    <span className="text-[#FAF8F5] dark:text-[#121212]">
                      {loading ? "TRANSMITTING..." : "TRANSMIT MESSAGE"}
                    </span>
                    <Send size={13} className={`text-[#FAF8F5] dark:text-[#121212] ${loading ? "animate-pulse" : ""}`} />
                  </button>
                </form>
              </div>
            )}
          </div>

          {/* Modal Footer */}
          <div className="px-6 py-3.5 border-t border-[#121212] dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] flex items-center justify-between text-[11.5px] font-mono text-[#6B655D] dark:text-[#9A9188]">
            <span>END-TO-END ENCRYPTED</span>
            <span>STATUS: AVAILABLE FOR HIRE</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
