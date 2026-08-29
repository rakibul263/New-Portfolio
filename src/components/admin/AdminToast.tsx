"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";

interface Toast {
  id: string;
  type: "success" | "error" | "info";
  title?: string;
  message: string;
}

interface ToastContextType {
  toast: (options: { message: string; title?: string; type?: "success" | "error" | "info" }) => void;
  success: (message: string, title?: string) => void;
  error: (message: string, title?: string) => void;
  info: (message: string, title?: string) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toast = useCallback(
    ({ message, title, type = "info" }: { message: string; title?: string; type?: "success" | "error" | "info" }) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`;
      setToasts((prev) => [...prev, { id, message, title, type }]);
      setTimeout(() => removeToast(id), 4000);
    },
    [removeToast]
  );

  const success = useCallback((message: string, title?: string) => toast({ message, title, type: "success" }), [toast]);
  const error = useCallback((message: string, title?: string) => toast({ message, title, type: "error" }), [toast]);
  const info = useCallback((message: string, title?: string) => toast({ message, title, type: "info" }), [toast]);

  return (
    <ToastContext.Provider value={{ toast, success, error, info }}>
      {children}
      <div className="fixed bottom-5 right-5 z-[9999] flex flex-col space-y-2 pointer-events-none max-w-sm w-full px-4">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="pointer-events-auto w-full p-3.5 border border-[#121212] dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] shadow-[3px_3px_0px_#121212] dark:shadow-[3px_3px_0px_#00000080] flex items-start gap-3 select-none transition-colors"
            >
              <div className="shrink-0 mt-0.5">
                {t.type === "success" && <CheckCircle2 size={16} className="text-[#16A34A] dark:text-[#4ADE80]" />}
                {t.type === "error" && <AlertCircle size={16} className="text-[#DC2626] dark:text-[#F87171]" />}
                {t.type === "info" && <Info size={16} className="text-[#2563EB] dark:text-[#60A5FA]" />}
              </div>

              <div className="flex-1 min-w-0">
                {t.title && (
                  <h5 className="font-mono text-[11.5px] font-bold tracking-wider text-[#121212] dark:text-[#FAF8F5] uppercase mb-0.5">
                    {t.title}
                  </h5>
                )}
                <p className="font-sans text-[12.5px] text-[#2D2A26] dark:text-[#EAE4DC] leading-snug">
                  {t.message}
                </p>
              </div>

              <button
                onClick={() => removeToast(t.id)}
                className="text-[#6B655D] dark:text-[#9A9188] hover:text-[#121212] dark:hover:text-[#FAF8F5] transition-colors p-0.5 cursor-pointer shrink-0"
              >
                <X size={14} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
};
