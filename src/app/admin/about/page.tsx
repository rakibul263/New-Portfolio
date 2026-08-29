"use client";

import React, { useState, useEffect } from "react";
import { Save, Plus, Trash2, BookOpen } from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminCard } from "@/components/admin/AdminCard";
import { FormField, TextInput, TextArea, SwitchToggle, Button } from "@/components/admin/FormControls";
import { useToast } from "@/components/admin/AdminToast";
import { AboutData, AboutSpecialization, AboutStatistic } from "@/types/cms";

export default function AboutAdminPage() {
  const [about, setAbout] = useState<AboutData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { success, error } = useToast();

  useEffect(() => {
    fetchAboutData();
  }, []);

  const fetchAboutData = async () => {
    try {
      const res = await fetch("/api/admin/about");
      if (res.ok) {
        const data = await res.json();
        setAbout(data.about);
      }
    } catch {
      error("Failed to load about section data.");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!about) return;

    setSaving(true);
    try {
      const res = await fetch("/api/admin/about", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(about),
      });

      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || "Failed to update about section.");
      }

      success("About section saved successfully.");
    } catch (err: any) {
      error(err.message || "Failed to update about section.");
    } finally {
      setSaving(false);
    }
  };

  // Paragraph helpers
  const handleAddParagraph = () => {
    if (!about) return;
    setAbout({
      ...about,
      storyParagraphs: [...about.storyParagraphs, ""],
    });
  };

  const handleUpdateParagraph = (idx: number, text: string) => {
    if (!about) return;
    const updated = [...about.storyParagraphs];
    updated[idx] = text;
    setAbout({ ...about, storyParagraphs: updated });
  };

  const handleRemoveParagraph = (idx: number) => {
    if (!about) return;
    setAbout({
      ...about,
      storyParagraphs: about.storyParagraphs.filter((_, i) => i !== idx),
    });
  };

  // Specialization helpers
  const handleUpdateSpec = (idx: number, field: keyof AboutSpecialization, val: string) => {
    if (!about) return;
    const updated = [...about.specializations];
    updated[idx] = { ...updated[idx], [field]: val };
    setAbout({ ...about, specializations: updated });
  };

  // Stat helpers
  const handleUpdateStat = (idx: number, field: keyof AboutStatistic, val: any) => {
    if (!about) return;
    const updated = [...about.statistics];
    updated[idx] = { ...updated[idx], [field]: val };
    setAbout({ ...about, statistics: updated });
  };

  if (loading || !about) {
    return (
      <AdminLayout>
        <div className="py-20 text-center font-mono text-[#6B655D]">
          Loading about section configuration...
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <form onSubmit={handleSave}>
        <AdminPageHeader
          sectionNum="04. ABOUT"
          title="About Page & Specializations"
          subtitle="Configure your biography narrative, core technical specializations, and highlight statistics."
          actions={
            <Button
              type="submit"
              variant="primary"
              loading={saving}
              icon={<Save size={14} />}
            >
              SAVE ABOUT SETTINGS
            </Button>
          }
        />

        <div className="space-y-6">
          {/* Main Headings */}
          <AdminCard title="Header Titles" badge="ABOUT PAGE">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField label="Section Header Badge">
                <TextInput
                  value={about.sectionTitle}
                  onChange={(e) => setAbout({ ...about, sectionTitle: e.target.value })}
                  placeholder="e.g. 01. ABOUT ME // BIOGRAPHY"
                />
              </FormField>

              <FormField label="Main Display Headline">
                <TextInput
                  value={about.subtitle}
                  onChange={(e) => setAbout({ ...about, subtitle: e.target.value })}
                  placeholder="e.g. Crafting Digital Experiences That Make an Impact."
                />
              </FormField>

              <div className="sm:col-span-2">
                <FormField label="Story Section Title">
                  <TextInput
                    value={about.originHeading}
                    onChange={(e) => setAbout({ ...about, originHeading: e.target.value })}
                    placeholder="e.g. Code. Solve. Elevate."
                  />
                </FormField>
              </div>
            </div>
          </AdminCard>

          {/* Story Paragraphs */}
          <AdminCard
            title="My Story & Origin Paragraphs"
            badge="NARRATIVE"
            actions={
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={handleAddParagraph}
                icon={<Plus size={12} />}
              >
                ADD PARAGRAPH
              </Button>
            }
          >
            <div className="space-y-3">
              {about.storyParagraphs.map((para, idx) => (
                <div key={idx} className="flex items-start gap-2 bg-[#F5F0EE] dark:bg-[#141416] p-3 border border-[#121212]/15 dark:border-[#383530] rounded-xs transition-colors">
                  <div className="flex-1">
                    <FormField label={`Paragraph ${idx + 1}`}>
                      <TextArea
                        rows={3}
                        value={para}
                        onChange={(e) => handleUpdateParagraph(idx, e.target.value)}
                        placeholder="Write story paragraph..."
                      />
                    </FormField>
                  </div>
                  {about.storyParagraphs.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveParagraph(idx)}
                      className="p-1 text-[#DC2626] dark:text-[#F87171] hover:bg-red-100 dark:hover:bg-red-950/40 rounded mt-6 cursor-pointer"
                      title="Remove paragraph"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </AdminCard>

          {/* Specializations (4 Cards) */}
          <AdminCard title="Core Specializations (What I Do Best)" badge="SPECIALIZATIONS">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {about.specializations.map((spec, idx) => (
                <div key={spec.id || idx} className="p-3.5 bg-[#F5F0EE] dark:bg-[#141416] border border-[#121212]/20 dark:border-[#383530] rounded-xs space-y-2.5 transition-colors">
                  <FormField label={`Specialization ${idx + 1} Title`}>
                    <TextInput
                      value={spec.title}
                      onChange={(e) => handleUpdateSpec(idx, "title", e.target.value)}
                      placeholder="e.g. Full Stack Development"
                    />
                  </FormField>

                  <FormField label="Description">
                    <TextArea
                      rows={2}
                      value={spec.description}
                      onChange={(e) => handleUpdateSpec(idx, "description", e.target.value)}
                      placeholder="Short description of this capability..."
                    />
                  </FormField>
                </div>
              ))}
            </div>
          </AdminCard>

          {/* Statistics Counters */}
          <AdminCard title="Key Numbers & Statistics" badge="STATS">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {about.statistics.map((stat, idx) => (
                <div key={stat.id || idx} className="p-3.5 bg-[#F5F0EE] dark:bg-[#141416] border border-[#121212]/20 dark:border-[#383530] rounded-xs space-y-2.5 transition-colors">
                  <FormField label={`Stat ${idx + 1} Value`}>
                    <TextInput
                      value={stat.value}
                      onChange={(e) => handleUpdateStat(idx, "value", e.target.value)}
                      placeholder="e.g. 3+ Years"
                      className="font-serif font-bold text-lg"
                    />
                  </FormField>

                  <FormField label="Label">
                    <TextInput
                      value={stat.label}
                      onChange={(e) => handleUpdateStat(idx, "label", e.target.value)}
                      placeholder="e.g. Professional Experience"
                    />
                  </FormField>

                  <SwitchToggle
                    label="Highlight Accent"
                    checked={!!stat.highlight}
                    onChange={(checked) => handleUpdateStat(idx, "highlight", checked)}
                  />
                </div>
              ))}
            </div>
          </AdminCard>
        </div>
      </form>
    </AdminLayout>
  );
}
