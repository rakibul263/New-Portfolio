"use client";

import React from "react";
import { AlertTriangle } from "lucide-react";
import { AdminModal } from "./AdminModal";
import { Button } from "./FormControls";

interface ConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
  message?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  isDestructive?: boolean;
  loading?: boolean;
}

export const ConfirmModal: React.FC<ConfirmModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title = "Confirm Action",
  message = "Are you sure you want to proceed? This action cannot be undone.",
  confirmLabel = "CONFIRM & DELETE",
  cancelLabel = "CANCEL",
  isDestructive = true,
  loading = false,
}) => {
  return (
    <AdminModal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      badge="CAUTION"
      maxWidth="md"
    >
      <div className="space-y-4 pt-1">
        <div className="flex items-start gap-3 p-3.5 bg-[#DC2626]/10 border border-[#DC2626]/30 rounded-xs">
          <AlertTriangle size={20} className="text-[#DC2626] shrink-0 mt-0.5" />
          <p className="text-[12.5px] font-sans text-[#121212] dark:text-[#FAF8F5] leading-relaxed">
            {message}
          </p>
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-[#121212]/15 dark:border-[#383530]">
          <Button
            type="button"
            variant="secondary"
            onClick={onClose}
            disabled={loading}
          >
            {cancelLabel}
          </Button>
          <Button
            type="button"
            variant={isDestructive ? "danger" : "primary"}
            onClick={onConfirm}
            loading={loading}
          >
            {confirmLabel}
          </Button>
        </div>
      </div>
    </AdminModal>
  );
};
