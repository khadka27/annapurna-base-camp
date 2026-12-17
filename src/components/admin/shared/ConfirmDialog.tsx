"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { AlertTriangle, CheckCircle2, Info, X } from "lucide-react";

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  description: string;
  confirmText?: string;
  cancelText?: string;
  variant?: "default" | "success" | "warning" | "danger";
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog({
  open,
  title,
  description,
  confirmText = "Confirm",
  cancelText = "Cancel",
  variant = "default",
  loading = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !loading) onCancel();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, loading, onCancel]);

  const iconColor =
    variant === "danger"
      ? "bg-[var(--adm-danger-bg)] text-[var(--adm-danger)]"
      : variant === "warning"
        ? "bg-[var(--adm-warning-bg)] text-[var(--adm-warning)]"
        : variant === "success"
          ? "bg-[var(--adm-success-bg)] text-[var(--adm-success)]"
          : "bg-[var(--adm-active-nav)] text-[var(--adm-text)]";

  const confirmBtnStyle =
    variant === "danger"
      ? "bg-[var(--adm-danger)] hover:opacity-90 text-white"
      : variant === "success"
        ? "bg-[var(--adm-success)] hover:opacity-90 text-white"
        : "bg-[var(--adm-primary)] hover:bg-[var(--adm-primary-hover)] text-[var(--adm-primary-fg)]";

  const Icon =
    variant === "danger" || variant === "warning"
      ? AlertTriangle
      : variant === "success"
        ? CheckCircle2
        : Info;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={() => {
            if (!loading) onCancel();
          }}
          role="dialog"
          aria-modal="true"
          aria-label={title}
          className="fixed inset-0 z-[80] bg-black/45 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <motion.div
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.98, y: 6 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.98, y: 4 }
            }
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[440px] rounded-[14px] border border-[var(--adm-border)] bg-[var(--adm-card)] p-6 shadow-[0_24px_64px_rgba(0,0,0,0.22)]"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <div
                  className={`w-10 h-10 rounded-[10px] flex items-center justify-center shrink-0 ${iconColor}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-[16px] font-semibold text-[var(--adm-text)] leading-snug">
                    {title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[var(--adm-text-sec)]">
                    {description}
                  </p>
                </div>
              </div>

              <button
                type="button"
                disabled={loading}
                onClick={onCancel}
                aria-label="Close dialog"
                className="w-8 h-8 rounded-[8px] flex items-center justify-center text-[var(--adm-muted)] hover:bg-[var(--adm-active-nav)] shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                disabled={loading}
                onClick={onCancel}
                className="h-10 px-4 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] hover:bg-[var(--adm-active-nav)] text-[13.5px] font-medium text-[var(--adm-text)] transition-colors cursor-pointer"
              >
                {cancelText}
              </button>
              <button
                type="button"
                disabled={loading}
                onClick={onConfirm}
                className={`h-10 px-4 rounded-[9px] text-[13.5px] font-medium transition-opacity cursor-pointer disabled:opacity-60 ${confirmBtnStyle}`}
              >
                {loading ? "Processing..." : confirmText}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
