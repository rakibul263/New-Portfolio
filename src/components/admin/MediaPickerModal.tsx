"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Search, Image as ImageIcon, FileText, Check, Loader2 } from "lucide-react";
import { AdminModal } from "./AdminModal";
import { Button } from "./FormControls";

interface MediaPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (url: string) => void;
}

export const MediaPickerModal: React.FC<MediaPickerModalProps> = ({
  isOpen,
  onClose,
  onSelect,
}) => {
  const [mediaList, setMediaList] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedUrl, setSelectedUrl] = useState<string>("");

  useEffect(() => {
    if (isOpen) {
      fetchMedia();
    }
  }, [isOpen]);

  const fetchMedia = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/media");
      if (res.ok) {
        const data = await res.json();
        setMediaList(data.media || []);
      }
    } catch {
      // Ignore
    } finally {
      setLoading(false);
    }
  };

  const filteredMedia = mediaList.filter((m) =>
    (m.originalName || m.filename || m.url).toLowerCase().includes(search.toLowerCase())
  );

  const handleConfirmSelect = () => {
    if (selectedUrl) {
      onSelect(selectedUrl);
      onClose();
    }
  };

  return (
    <AdminModal
      isOpen={isOpen}
      onClose={onClose}
      title="Select from Media Library"
      subtitle="Choose an existing asset or previously uploaded file"
      badge="ASSET BROWSER"
      maxWidth="3xl"
      footer={
        <div className="flex items-center justify-between w-full">
          <span className="font-mono text-[11px] text-[#6B655D] truncate max-w-md">
            {selectedUrl ? `Selected: ${selectedUrl}` : "Click an asset to select"}
          </span>
          <div className="flex items-center gap-2">
            <Button type="button" variant="secondary" onClick={onClose}>
              CANCEL
            </Button>
            <Button
              type="button"
              variant="primary"
              disabled={!selectedUrl}
              onClick={handleConfirmSelect}
              icon={<Check size={12} />}
            >
              INSERT ASSET
            </Button>
          </div>
        </div>
      }
    >
      <div className="space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B655D] dark:text-[#9A9188]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search media by filename..."
            className="w-full pl-9 pr-3 py-1.5 bg-[#FAF8F5] dark:bg-[#141416] border border-[#121212]/30 dark:border-[#383530] text-[12px] font-sans text-[#121212] dark:text-[#FAF8F5] placeholder-[#6B655D] dark:placeholder-[#9A9188] focus:outline-none focus:border-[#121212] dark:focus:border-[#D4AF37] rounded-xs"
          />
        </div>

        {/* Gallery Grid */}
        {loading ? (
          <div className="py-12 flex flex-col items-center justify-center space-y-2 text-[#6B655D] dark:text-[#9A9188]">
            <Loader2 size={24} className="animate-spin text-[#121212] dark:text-[#FAF8F5]" />
            <span className="font-mono text-[11px]">LOADING MEDIA REPOSITORY...</span>
          </div>
        ) : filteredMedia.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-h-[380px] overflow-y-auto p-1 scrollbar-thin">
            {filteredMedia.map((file) => {
              const isSelected = selectedUrl === file.url;
              const isPdf = file.url?.endsWith(".pdf") || file.mimeType === "application/pdf";

              return (
                <div
                  key={file.id || file.url}
                  onClick={() => setSelectedUrl(file.url)}
                  className={`group relative aspect-square border-2 rounded-xs overflow-hidden cursor-pointer bg-[#FAF8F5] dark:bg-[#18181A] transition-all flex flex-col items-center justify-center p-2 text-center ${
                    isSelected
                      ? "border-[#121212] dark:border-[#D4AF37] shadow-[2px_2px_0px_#121212] dark:shadow-[2px_2px_0px_#D4AF37] bg-[#EAE4D9] dark:bg-[#252528]"
                      : "border-[#121212]/20 dark:border-[#383530] hover:border-[#121212]/60 dark:hover:border-[#D4AF37] hover:bg-[#F5F0EE] dark:hover:bg-[#202024]"
                  }`}
                >
                  {isPdf ? (
                    <div className="flex flex-col items-center justify-center space-y-1">
                      <FileText size={24} className="text-[#121212] dark:text-[#FAF8F5]" />
                      <span className="font-mono text-[9px] font-bold uppercase truncate max-w-[100px] text-[#121212] dark:text-[#FAF8F5]">
                        {file.originalName || "Document.pdf"}
                      </span>
                    </div>
                  ) : (
                    <div className="relative w-full h-full">
                      <Image
                        src={file.url}
                        alt={file.originalName || file.filename || "Media asset"}
                        fill
                        unoptimized
                        className="object-cover object-center"
                      />
                    </div>
                  )}

                  {isSelected && (
                    <div className="absolute top-1 right-1 w-5 h-5 bg-[#121212] text-[#FAF8F5] flex items-center justify-center rounded-xs shadow-xs">
                      <Check size={12} />
                    </div>
                  )}

                  <div className="absolute inset-x-0 bottom-0 bg-[#121212]/80 text-[#FAF8F5] p-1 text-[8.5px] font-mono truncate opacity-0 group-hover:opacity-100 transition-opacity">
                    {file.originalName || file.filename}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="py-10 text-center text-[#6B655D] font-mono text-[11px] border border-dashed border-[#121212]/20 bg-[#FAF8F5]">
            No matching media assets found.
          </div>
        )}
      </div>
    </AdminModal>
  );
};
