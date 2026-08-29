"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { Upload, X, Image as ImageIcon, Link as LinkIcon, Loader2, Check, FolderOpen } from "lucide-react";
import { Button, FormField } from "./FormControls";
import { useToast } from "./AdminToast";
import { MediaPickerModal } from "./MediaPickerModal";

interface ImageUploadFieldProps {
  label?: string;
  value: string;
  onChange: (url: string) => void;
  helperText?: string;
  aspectRatio?: "square" | "portrait" | "landscape" | "video";
}

export const ImageUploadField: React.FC<ImageUploadFieldProps> = ({
  label = "Upload Image / File",
  value,
  onChange,
  helperText,
  aspectRatio = "portrait",
}) => {
  const [uploading, setUploading] = useState(false);
  const [isUrlMode, setIsUrlMode] = useState(false);
  const [urlInput, setUrlInput] = useState(value);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { success, error } = useToast();

  const handleProcessFile = async (file: File) => {
    if (file.size > 15 * 1024 * 1024) {
      error("File exceeds maximum allowed size (15MB).");
      return;
    }

    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/admin/media", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || "Upload failed");
      }

      onChange(data.item.url);
      success("File uploaded and saved to Media Library.");
    } catch (err: any) {
      error(err.message || "Failed to upload file.");
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleProcessFile(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleProcessFile(file);
  };

  const handleUrlSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (urlInput.trim()) {
      onChange(urlInput.trim());
      setIsUrlMode(false);
      success("URL updated.");
    }
  };

  const aspectClass = {
    square: "aspect-square w-32",
    portrait: "aspect-[4/5] w-32 sm:w-36",
    landscape: "aspect-[16/9] w-48",
    video: "aspect-[16/10] w-48",
  }[aspectRatio];

  return (
    <FormField label={label} helperText={helperText}>
      <div className="space-y-3">
        {value ? (
          <div className="flex items-start gap-4 p-3 bg-[#FAF8F5] dark:bg-[#18181A] border border-[#121212]/30 dark:border-[#383530] rounded-xs transition-colors">
            {/* Preview Box */}
            <div className={`relative ${aspectClass} border border-[#121212]/20 dark:border-[#383530] bg-[#EAE4D9] dark:bg-[#252528] rounded-xs overflow-hidden shrink-0`}>
              {value.endsWith(".pdf") ? (
                <div className="w-full h-full flex flex-col items-center justify-center p-2 text-center text-[10px] font-mono">
                  <span className="font-bold text-[#121212] dark:text-[#FAF8F5]">PDF FILE</span>
                  <span className="truncate max-w-full text-[#6B655D] dark:text-[#9A9188]">{value.split("/").pop()}</span>
                </div>
              ) : (
                <Image
                  src={value}
                  alt="Uploaded media preview"
                  fill
                  unoptimized
                  className="object-cover object-center"
                />
              )}
            </div>

            {/* File Info and Action Controls */}
            <div className="flex-1 min-w-0 flex flex-col justify-between h-full space-y-2">
              <div>
                <span className="font-mono text-[9.5px] font-bold text-[#6B655D] dark:text-[#9A9188] uppercase tracking-wider block">
                  CURRENT ASSET PATH:
                </span>
                <p className="font-mono text-[11px] text-[#121212] dark:text-[#FAF8F5] truncate select-all bg-[#F5F0EE] dark:bg-[#141416] p-1.5 border border-[#121212]/10 dark:border-[#383530] mt-1">
                  {value}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => fileInputRef.current?.click()}
                  icon={<Upload size={11} />}
                >
                  REPLACE
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => setPickerOpen(true)}
                  icon={<FolderOpen size={11} />}
                >
                  MEDIA LIBRARY
                </Button>
                <Button
                  type="button"
                  variant="danger"
                  size="sm"
                  onClick={() => onChange("")}
                  icon={<X size={11} />}
                >
                  REMOVE
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-2">
            {!isUrlMode ? (
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed p-6 text-center cursor-pointer transition-all rounded-xs flex flex-col items-center justify-center space-y-2 group ${
                  isDragging
                    ? "border-[#121212] dark:border-[#D4AF37] bg-[#EAE4D9] dark:bg-[#252528]"
                    : "border-[#121212]/30 dark:border-[#383530] hover:border-[#121212] dark:hover:border-[#D4AF37] bg-[#FAF8F5] dark:bg-[#141416]"
                }`}
              >
                <div className="w-10 h-10 rounded-full bg-[#F5F0EE] dark:bg-[#1C1C1F] border border-[#121212]/20 dark:border-[#383530] flex items-center justify-center group-hover:scale-105 transition-transform">
                  {uploading ? (
                    <Loader2 size={18} className="animate-spin text-[#121212] dark:text-[#FAF8F5]" />
                  ) : (
                    <Upload size={18} className="text-[#121212] dark:text-[#FAF8F5]" />
                  )}
                </div>

                <div>
                  <span className="font-mono text-[11.5px] font-bold tracking-wider text-[#121212] dark:text-[#FAF8F5] uppercase block">
                    {uploading ? "UPLOADING FILE..." : "CLICK OR DRAG & DROP FILE TO UPLOAD"}
                  </span>
                  <span className="font-sans text-[11px] text-[#6B655D] dark:text-[#9A9188] mt-0.5 block">
                    Supports PNG, JPG, WEBP, SVG, PDF (Up to 15MB)
                  </span>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setPickerOpen(true);
                    }}
                    className="font-mono text-[10px] text-[#121212] dark:text-[#FAF8F5] bg-[#F5F0EE] dark:bg-[#1C1C1F] px-2.5 py-1 border border-[#121212]/20 dark:border-[#383530] hover:border-[#121212] dark:hover:border-[#D4AF37] tracking-wider uppercase cursor-pointer flex items-center gap-1"
                  >
                    <FolderOpen size={11} />
                    <span>Choose from Media Library</span>
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsUrlMode(true);
                    }}
                    className="font-mono text-[10px] text-[#6B655D] dark:text-[#9A9188] hover:text-[#121212] dark:hover:text-[#FAF8F5] underline tracking-wider uppercase cursor-pointer"
                  >
                    Direct URL
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-3 bg-[#FAF8F5] dark:bg-[#18181A] border border-[#121212]/30 dark:border-[#383530] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold uppercase text-[#6B655D] dark:text-[#9A9188]">
                    ENTER DIRECT IMAGE / FILE URL
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsUrlMode(false)}
                    className="text-[#6B655D] dark:text-[#9A9188] hover:text-[#121212] dark:hover:text-[#FAF8F5] font-mono text-[10px] uppercase cursor-pointer"
                  >
                    Switch to upload
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    placeholder="https://example.com/image.png or /Hero_Photo.png"
                    className="flex-1 px-3 py-1.5 bg-[#F5F0EE] dark:bg-[#141416] border border-[#121212]/20 dark:border-[#383530] text-[12px] font-sans text-[#121212] dark:text-[#FAF8F5] focus:outline-none focus:border-[#121212] dark:focus:border-[#D4AF37]"
                  />
                  <Button type="button" size="sm" onClick={handleUrlSubmit} icon={<Check size={11} />}>
                    SET URL
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*,application/pdf"
          className="hidden"
          onChange={handleFileUpload}
        />

        {/* Media Library Selector Modal */}
        <MediaPickerModal
          isOpen={pickerOpen}
          onClose={() => setPickerOpen(false)}
          onSelect={(url) => {
            onChange(url);
            success("Asset selected from Media Library.");
          }}
        />
      </div>
    </FormField>
  );
};
