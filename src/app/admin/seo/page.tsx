"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Save, Globe, Share2, Eye } from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminCard } from "@/components/admin/AdminCard";
import { FormField, TextInput, TextArea, TagsInput, SelectInput, Button } from "@/components/admin/FormControls";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import { useToast } from "@/components/admin/AdminToast";
import { SeoSettings } from "@/types/cms";

export default function SeoAdminPage() {
  const [seo, setSeo] = useState<SeoSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { success, error } = useToast();

  useEffect(() => {
    fetchSeo();
  }, []);

  const fetchSeo = async () => {
    try {
      const res = await fetch("/api/admin/seo");
      if (res.ok) {
        const data = await res.json();
        setSeo(data.seo);
      }
    } catch {
      error("Failed to load SEO configuration.");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!seo) return;

    setSaving(true);
    try {
      const res = await fetch("/api/admin/seo", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(seo),
      });

      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || "Failed to update SEO settings.");
      }

      success("SEO metadata saved successfully.");
    } catch (err: any) {
      error(err.message || "Failed to update SEO.");
    } finally {
      setSaving(false);
    }
  };

  if (loading || !seo) {
    return (
      <AdminLayout>
        <div className="py-20 text-center font-mono text-[#6B655D]">
          Loading SEO configuration...
        </div>
      </AdminLayout>
    );
  }

  const domain = (seo.canonicalUrl || "https://rakibul-shuvo.dev").replace(/^https?:\/\//, "");

  return (
    <AdminLayout>
      <form onSubmit={handleSave} className="space-y-6">
        <AdminPageHeader
          sectionNum="17. SEO"
          title="Global SEO & Social Graph Metadata"
          subtitle="Configure search engine title tags, meta descriptions, OpenGraph social cards, and indexing keywords."
          actions={
            <Button type="submit" variant="primary" loading={saving} icon={<Save size={14} />}>
              SAVE SEO SETTINGS
            </Button>
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column: Search Metadata */}
          <AdminCard title="Search Engine Indexing" badge="META TAGS">
            <div className="space-y-4">
              <FormField label="Global Website Title" required>
                <TextInput
                  required
                  value={seo.siteTitle}
                  onChange={(e) => setSeo({ ...seo, siteTitle: e.target.value })}
                  placeholder="e.g. Rakibul Shuvo — Full Stack Developer"
                />
              </FormField>

              <FormField label="Primary Meta Description" required>
                <TextArea
                  required
                  rows={3}
                  value={seo.metaDescription}
                  onChange={(e) => setSeo({ ...seo, metaDescription: e.target.value })}
                  placeholder="Brief summary for Google search snippets (150-160 characters)..."
                />
              </FormField>

              <FormField label="Indexing Keywords (Tags)">
                <TagsInput
                  tags={seo.keywords || []}
                  onChange={(keywords) => setSeo({ ...seo, keywords })}
                  placeholder="Type keyword and press Enter..."
                />
              </FormField>

              <div className="grid grid-cols-2 gap-3">
                <FormField label="Author Name">
                  <TextInput
                    value={seo.author}
                    onChange={(e) => setSeo({ ...seo, author: e.target.value })}
                    placeholder="Rakibul Shuvo"
                  />
                </FormField>

                <FormField label="Canonical URL">
                  <TextInput
                    value={seo.canonicalUrl}
                    onChange={(e) => setSeo({ ...seo, canonicalUrl: e.target.value })}
                    placeholder="https://rakibul-shuvo.dev"
                  />
                </FormField>
              </div>
            </div>
          </AdminCard>

          {/* Right Column: Social Graph & OpenGraph */}
          <AdminCard title="OpenGraph & Social Previews" badge="SOCIAL CARDS">
            <div className="space-y-4">
              <FormField label="OG Share Title">
                <TextInput
                  value={seo.ogTitle}
                  onChange={(e) => setSeo({ ...seo, ogTitle: e.target.value })}
                  placeholder="e.g. Rakibul Shuvo — Full Stack Developer"
                />
              </FormField>

              <FormField label="OG Share Description">
                <TextArea
                  rows={2}
                  value={seo.ogDescription}
                  onChange={(e) => setSeo({ ...seo, ogDescription: e.target.value })}
                  placeholder="Description when shared on LinkedIn, Twitter, Discord..."
                />
              </FormField>

              <FormField label="Twitter / X Card Format">
                <SelectInput
                  value={seo.twitterCard}
                  onChange={(e) => setSeo({ ...seo, twitterCard: e.target.value })}
                  options={[
                    { label: "Large Summary Image (summary_large_image)", value: "summary_large_image" },
                    { label: "Standard Summary (summary)", value: "summary" },
                  ]}
                />
              </FormField>

              <ImageUploadField
                label="OpenGraph Social Banner Image"
                value={seo.ogImage}
                onChange={(url) => setSeo({ ...seo, ogImage: url })}
                aspectRatio="landscape"
                helperText="1200x630px recommended image for social embeds"
              />
            </div>
          </AdminCard>
        </div>

        {/* Live Visual Previews */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Google Search Snippet Preview */}
          <AdminCard title="Live Google Search Result Preview" badge="SIMULATION">
            <div className="p-4 bg-white border border-[#D5CEBE] rounded-xs shadow-xs space-y-1 font-sans">
              <div className="flex items-center gap-2 text-[12px] text-[#202124]">
                <div className="w-4 h-4 rounded-full bg-[#121212] flex items-center justify-center text-white text-[8px] font-mono">
                  R
                </div>
                <div className="flex flex-col leading-none">
                  <span className="text-[11px] font-medium text-[#202124]">{seo.siteTitle.split("—")[0].trim()}</span>
                  <span className="text-[10px] text-[#4d5156] truncate">https://{domain}</span>
                </div>
              </div>

              <h4 className="text-[16px] text-[#1a0dab] hover:underline cursor-pointer font-medium leading-snug pt-1 line-clamp-1">
                {seo.siteTitle || "Portfolio Site Title"}
              </h4>

              <p className="text-[12.5px] text-[#4d5156] leading-relaxed line-clamp-2">
                {seo.metaDescription || "Provide a meta description to preview how your portfolio appears in search engine results."}
              </p>
            </div>
          </AdminCard>

          {/* Social Card Preview */}
          <AdminCard title="Live Social Share Card (Twitter / LinkedIn)" badge="SIMULATION">
            <div className="border border-[#121212]/20 dark:border-[#383530] rounded-xs bg-[#FAF8F5] dark:bg-[#141416] overflow-hidden shadow-xs">
              <div className="relative aspect-[1.91/1] w-full bg-[#EAE4D9] dark:bg-[#252528] flex items-center justify-center">
                {seo.ogImage ? (
                  <Image
                    src={seo.ogImage}
                    alt="OG Banner preview"
                    fill
                    unoptimized
                    className="object-cover object-center"
                  />
                ) : (
                  <span className="font-mono text-[11px] text-[#6B655D] dark:text-[#9A9188]">NO OG IMAGE SET</span>
                )}
              </div>

              <div className="p-3 border-t border-[#121212]/15 dark:border-[#383530] bg-white dark:bg-[#18181A] space-y-1">
                <span className="text-[10px] font-mono text-[#6B655D] dark:text-[#9A9188] uppercase block truncate">
                  {domain}
                </span>
                <h4 className="text-[13.5px] font-bold text-[#121212] dark:text-[#FAF8F5] leading-tight line-clamp-1">
                  {seo.ogTitle || seo.siteTitle}
                </h4>
                <p className="text-[11.5px] text-[#554F47] dark:text-[#C5BEB4] line-clamp-2">
                  {seo.ogDescription || seo.metaDescription}
                </p>
              </div>
            </div>
          </AdminCard>
        </div>
      </form>
    </AdminLayout>
  );
}
