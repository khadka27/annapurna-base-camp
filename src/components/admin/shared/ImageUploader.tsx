"use client";

import React, { useState } from "react";
import { ImagePlus, Loader2, Upload, X } from "lucide-react";

interface ImageUploaderProps {
  value: string;
  onChange: (url: string) => void;
  onUploadError?: (msg: string) => void;
  onUploadSuccess?: (url: string) => void;
  label?: string;
  placeholder?: string;
}

export function ImageUploader({
  value,
  onChange,
  onUploadError,
  onUploadSuccess,
  label = "Image",
  placeholder = "https://... or /uploads/...",
}: ImageUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  const uploadFile = async (file: File) => {
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (data?.success && data?.url) {
        onChange(data.url);
        onUploadSuccess?.(data.url);
      } else {
        onUploadError?.(data?.message || "Image upload failed.");
      }
    } catch {
      onUploadError?.("Network error while uploading image.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-2.5">
      {label && (
        <label className="text-[13px] font-medium text-[var(--adm-text)] block">
          {label}
        </label>
      )}

      {/* Drag and drop zone */}
      <label
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          const file = e.dataTransfer.files?.[0];
          if (file && file.type.startsWith("image/")) {
            uploadFile(file);
          }
        }}
        className={`flex flex-col items-center justify-center gap-2 rounded-[10px] border border-dashed p-4 text-center transition-colors cursor-pointer ${
          dragOver
            ? "border-[var(--adm-accent)] bg-[var(--adm-accent)]/5"
            : "border-[var(--adm-border)] bg-[var(--adm-subtle)]/40 hover:bg-[var(--adm-subtle)]"
        }`}
      >
        {uploading ? (
          <div className="flex items-center gap-2 text-[13px] text-[var(--adm-text-sec)] py-2">
            <Loader2 className="w-4 h-4 animate-spin text-[var(--adm-accent)]" />
            <span>Uploading image to server...</span>
          </div>
        ) : (
          <>
            <div className="w-9 h-9 rounded-[8px] bg-[var(--adm-card)] border border-[var(--adm-border)] flex items-center justify-center text-[var(--adm-muted)]">
              <Upload className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[13px] font-medium text-[var(--adm-text)]">
                Drop image here or click to upload
              </p>
              <p className="text-[12px] text-[var(--adm-muted)]">
                PNG, JPG, WEBP stored via /api/upload
              </p>
            </div>
          </>
        )}
        <input
          type="file"
          accept="image/*"
          disabled={uploading}
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) uploadFile(file);
          }}
        />
      </label>

      {/* URL Input + Preview Row */}
      <div className="flex items-center gap-2.5">
        {value ? (
          <div className="relative w-12 h-10 rounded-[8px] overflow-hidden border border-[var(--adm-border)] shrink-0 bg-[var(--adm-subtle)]">
            <img src={value} alt="" className="w-full h-full object-cover" />
            <button
              type="button"
              onClick={() => onChange("")}
              aria-label="Remove image URL"
              className="absolute inset-0 bg-black/45 opacity-0 hover:opacity-100 text-white flex items-center justify-center transition-opacity cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <div className="w-12 h-10 rounded-[8px] border border-[var(--adm-border)] bg-[var(--adm-subtle)] flex items-center justify-center text-[var(--adm-muted)] shrink-0">
            <ImagePlus className="w-4 h-4" />
          </div>
        )}

        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="flex-1 h-10 px-3 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] text-[13.5px] text-[var(--adm-text)] placeholder-[var(--adm-muted)] focus:outline-none focus:border-[var(--adm-accent)]"
        />
      </div>
    </div>
  );
}
