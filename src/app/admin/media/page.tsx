"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Upload, Copy, Check, Trash2, Search, FileText, Image as ImageIcon, Loader2, Eye, ExternalLink } from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminCard } from "@/components/admin/AdminCard";
import { AdminModal } from "@/components/admin/AdminModal";
import { ConfirmModal } from "@/components/admin/ConfirmModal";
import { Button } from "@/components/admin/FormControls";
import { useToast } from "@/components/admin/AdminToast";
import { MediaItem } from "@/types/cms";

export default function MediaAdminPage() {
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [previewMedia, setPreviewMedia] = useState<MediaItem | null>(null);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
  const [filterType, setFilterType] = useState<"all" | "images" | "documents">("all");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { success, error } = useToast();

  const fetchMedia = async () => {
    try {
      const res = await fetch("/api/admin/media");
      if (res.ok) {
        const data = await res.json();
        setMedia(data.media || []);
      }
    } catch {
      error("Failed to load media files.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMedia();
  }, []);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    let uploadedCount = 0;

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const formData = new FormData();
      formData.append("file", file);

      try {
        const res = await fetch("/api/admin/media", {
          method: "POST",
          body: formData,
        });
        const data = await res.json();
        if (res.ok && data.media) {
          setMedia(data.media);
          uploadedCount++;
        }
      } catch {
        // Continue with next file
      }
    }

    setUploading(false);
    if (uploadedCount > 0) {
      success(`${uploadedCount} file(s) uploaded successfully.`);
    } else {
      error("Failed to upload files.");
    }
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleCopyUrl = (item: MediaItem) => {
    navigator.clipboard.writeText(item.url);
    setCopiedId(item.id);
    success("File URL copied to clipboard.");
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleConfirmDelete = async () => {
    if (!deleteTargetId) return;

    try {
      const res = await fetch(`/api/admin/media?id=${deleteTargetId}`, { method: "DELETE" });
      const data = await res.json();
      if (res.ok) {
        setMedia(data.media);
        success("Asset deleted permanently.");
        if (previewMedia?.id === deleteTargetId) setPreviewMedia(null);
      }
    } catch {
      error("Failed to delete file.");
    } finally {
      setDeleteTargetId(null);
    }
  };

  const filteredMedia = media.filter((m) => {
    const matchesQuery = (m.originalName || m.filename || m.url).toLowerCase().includes(searchQuery.toLowerCase());
    const isPdf = m.mimeType === "application/pdf" || m.filename.endsWith(".pdf");
    if (!matchesQuery) return false;
    if (filterType === "images") return !isPdf;
    if (filterType === "documents") return isPdf;
    return true;
  });

  const formatFileSize = (bytes: number) => {
    if (!bytes) return "0 KB";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
  };

  return (
    <AdminLayout>
      <AdminPageHeader
        sectionNum="18. MEDIA"
        title="Centralized Media Vault"
        subtitle={`Upload, preview, and manage images, certificate proofs, and documents (${media.length} total files).`}
        actions={
          <div className="flex items-center gap-2">
            <Button
              variant="primary"
              onClick={() => fileInputRef.current?.click()}
              loading={uploading}
              icon={<Upload size={14} />}
            >
              UPLOAD ASSET
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="image/*,application/pdf"
              className="hidden"
              onChange={handleFileUpload}
            />
          </div>
        }
      />

      {/* Upload Dropzone Banner */}
      <div
        onClick={() => fileInputRef.current?.click()}
        className="mb-6 p-6 border-2 border-dashed border-[#121212]/30 dark:border-[#383530] hover:border-[#121212] dark:hover:border-[#D4AF37] bg-[#FAF8F5] dark:bg-[#141416] text-center cursor-pointer transition-colors flex flex-col items-center justify-center space-y-2 rounded-xs group"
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
            {uploading ? "UPLOADING ASSETS..." : "CLICK TO UPLOAD ASSETS OR DRAG & DROP"}
          </span>
          <span className="font-sans text-[11px] text-[#6B655D] dark:text-[#9A9188]">
            PNG, JPG, WEBP, SVG, PDF up to 15MB each
          </span>
        </div>
      </div>

      {/* Search & Filter Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b border-[#121212]/15 dark:border-[#383530]">
        <div className="flex items-center gap-2 flex-wrap">
          {(["all", "images", "documents"] as const).map((type) => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={`px-3 py-1 font-mono text-[10.5px] font-bold uppercase rounded-xs border transition-colors cursor-pointer ${
                filterType === type
                  ? "bg-[#121212] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#121212] border-[#121212] dark:border-[#FAF8F5]"
                  : "bg-[#FAF8F5] dark:bg-[#141416] text-[#6B655D] dark:text-[#C5BEB4] border-[#121212]/20 dark:border-[#383530] hover:border-[#121212]/50"
              }`}
            >
              {type === "all" ? `ALL (${media.length})` : type === "images" ? "IMAGES" : "DOCUMENTS / PDF"}
            </button>
          ))}
        </div>

        <div className="relative max-w-sm w-full">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8A8178] dark:text-[#9A9188]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search filenames..."
            className="w-full pl-9 pr-3 py-1.5 bg-[#FAF8F5] dark:bg-[#141416] border border-[#121212]/30 dark:border-[#383530] text-[12px] font-sans text-[#121212] dark:text-[#FAF8F5] rounded-xs focus:outline-none focus:border-[#121212] dark:focus:border-[#D4AF37]"
          />
        </div>
      </div>

      {/* Media Grid */}
      {filteredMedia.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filteredMedia.map((item) => {
            const isPdf = item.mimeType === "application/pdf" || item.filename.endsWith(".pdf");

            return (
              <div
                key={item.id}
                className="group relative border border-[#121212]/25 dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] p-2 flex flex-col justify-between hover:shadow-[3px_3px_0px_#12121230] dark:hover:shadow-[3px_3px_0px_#00000080] transition-all rounded-xs"
              >
                {/* Thumbnail Canvas */}
                <div
                  onClick={() => setPreviewMedia(item)}
                  className="relative aspect-[4/3] w-full bg-[#EAE4D9] dark:bg-[#252528] rounded-xs overflow-hidden mb-2 flex items-center justify-center border border-[#121212]/10 dark:border-[#383530] cursor-pointer"
                >
                  {isPdf ? (
                    <div className="flex flex-col items-center justify-center p-2 text-center">
                      <FileText size={28} className="text-[#121212] dark:text-[#FAF8F5] mb-1" />
                      <span className="font-mono text-[9px] font-bold text-[#121212] dark:text-[#FAF8F5] uppercase">
                        PDF FILE
                      </span>
                    </div>
                  ) : (
                    <Image
                      src={item.url}
                      alt={item.originalName || item.filename}
                      fill
                      unoptimized
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
                    />
                  )}
                  <div className="absolute inset-0 bg-[#121212]/0 group-hover:bg-[#121212]/20 transition-colors flex items-center justify-center">
                    <Eye size={16} className="text-[#FAF8F5] opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>

                {/* File Metadata */}
                <div className="space-y-1 min-w-0">
                  <span className="font-mono text-[11px] font-bold text-[#121212] dark:text-[#FAF8F5] block truncate" title={item.originalName || item.filename}>
                    {item.originalName || item.filename}
                  </span>
                  <div className="flex items-center justify-between text-[9px] font-mono text-[#8A8178] dark:text-[#9A9188]">
                    <span>{formatFileSize(item.size)}</span>
                    <span>{new Date(item.uploadedAt).toLocaleDateString()}</span>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="flex items-center justify-between pt-2 mt-2 border-t border-[#121212]/10 dark:border-[#383530]">
                  <button
                    onClick={() => handleCopyUrl(item)}
                    className="flex items-center gap-1 text-[10px] font-mono font-bold text-[#121212] dark:text-[#FAF8F5] hover:underline cursor-pointer"
                  >
                    {copiedId === item.id ? (
                      <>
                        <Check size={11} className="text-[#16A34A] dark:text-[#4ADE80]" />
                        <span className="text-[#16A34A] dark:text-[#4ADE80]">COPIED</span>
                      </>
                    ) : (
                      <>
                        <Copy size={11} />
                        <span>COPY URL</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => setDeleteTargetId(item.id)}
                    className="p-1 text-[#DC2626] dark:text-[#F87171] hover:bg-red-50 dark:hover:bg-red-950/50 rounded cursor-pointer"
                    title="Delete file"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="py-16 text-center text-[#6B655D] dark:text-[#9A9188] font-mono text-[12px] border border-dashed border-[#121212]/20 dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#141416]">
          No media files match your search.
        </div>
      )}

      {/* Lightbox / Asset Preview Modal */}
      {previewMedia && (
        <AdminModal
          isOpen={!!previewMedia}
          onClose={() => setPreviewMedia(null)}
          title={previewMedia.originalName || previewMedia.filename}
          subtitle={`Size: ${formatFileSize(previewMedia.size)} • Path: ${previewMedia.url}`}
          badge="ASSET PREVIEW"
          maxWidth="3xl"
          footer={
            <div className="w-full flex items-center justify-between">
              <Button
                variant="danger"
                size="sm"
                onClick={() => setDeleteTargetId(previewMedia.id)}
                icon={<Trash2 size={12} />}
              >
                DELETE ASSET
              </Button>

              <div className="flex items-center gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => handleCopyUrl(previewMedia)}
                  icon={<Copy size={12} />}
                >
                  COPY URL
                </Button>
                <a
                  href={previewMedia.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#121212] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#121212] font-mono text-[10.5px] font-bold tracking-wider uppercase rounded-xs hover:bg-[#2D2A26] dark:hover:bg-[#EAE4DC]"
                >
                  <span>OPEN ORIGINAL</span>
                  <ExternalLink size={11} />
                </a>
              </div>
            </div>
          }
        >
          <div className="flex flex-col items-center justify-center p-2">
            {previewMedia.url.endsWith(".pdf") ? (
              <div className="p-8 text-center space-y-2">
                <FileText size={48} className="mx-auto text-[#121212] dark:text-[#FAF8F5]" />
                <p className="font-mono text-sm font-bold text-[#121212] dark:text-[#FAF8F5]">
                  {previewMedia.originalName}
                </p>
                <a
                  href={previewMedia.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-[#2563EB] dark:text-[#60A5FA] hover:underline"
                >
                  Click to open PDF in new tab
                </a>
              </div>
            ) : (
              <div className="relative w-full max-h-[480px] aspect-[16/10] bg-[#EAE4D9] dark:bg-[#141416] rounded-xs overflow-hidden border border-[#121212]/20 dark:border-[#383530]">
                <Image
                  src={previewMedia.url}
                  alt={previewMedia.originalName || previewMedia.filename}
                  fill
                  unoptimized
                  className="object-contain"
                />
              </div>
            )}
          </div>
        </AdminModal>
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={!!deleteTargetId}
        onClose={() => setDeleteTargetId(null)}
        onConfirm={handleConfirmDelete}
        title="Delete Media File"
        message="Are you sure you want to permanently remove this file from your media storage?"
      />
    </AdminLayout>
  );
}
