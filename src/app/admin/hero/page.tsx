"use client";

import React, { useState, useEffect } from "react";
import { Save, Plus, Trash2, Sparkles, Terminal, Code2 } from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminCard } from "@/components/admin/AdminCard";
import { FormField, TextInput, Button } from "@/components/admin/FormControls";
import { useToast } from "@/components/admin/AdminToast";
import { HeroData, HeroMetric, HeroCapability, HeroCodeLine } from "@/types/cms";

export default function HeroAdminPage() {
  const [hero, setHero] = useState<HeroData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { success, error } = useToast();

  useEffect(() => {
    fetchHeroData();
  }, []);

  const fetchHeroData = async () => {
    try {
      const res = await fetch("/api/admin/hero");
      if (res.ok) {
        const data = await res.json();
        setHero(data.hero);
      }
    } catch {
      error("Failed to load hero section data.");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!hero) return;

    setSaving(true);
    try {
      const res = await fetch("/api/admin/hero", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(hero),
      });

      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || "Failed to update hero section.");
      }

      success("Hero section saved successfully.");
    } catch (err: any) {
      error(err.message || "Failed to update hero section.");
    } finally {
      setSaving(false);
    }
  };

  const handleUpdateMetric = (index: number, field: keyof HeroMetric, val: string) => {
    if (!hero) return;
    const updatedMetrics = [...hero.metrics];
    updatedMetrics[index] = { ...updatedMetrics[index], [field]: val };
    setHero({ ...hero, metrics: updatedMetrics });
  };

  const handleUpdateCapability = (index: number, field: keyof HeroCapability, val: string) => {
    if (!hero) return;
    const updated = [...hero.capabilities];
    updated[index] = { ...updated[index], [field]: val };
    setHero({ ...hero, capabilities: updated });
  };

  const handleUpdateCodeLine = (lineIdx: number, tokenIdx: number, field: "text" | "color", val: string) => {
    if (!hero) return;
    const lines = [...(hero.codeLines || [])];
    const tokens = [...lines[lineIdx].tokens];
    tokens[tokenIdx] = { ...tokens[tokenIdx], [field]: val };
    lines[lineIdx] = { ...lines[lineIdx], tokens };
    setHero({ ...hero, codeLines: lines });
  };

  if (loading || !hero) {
    return (
      <AdminLayout>
        <div className="py-20 text-center font-mono text-[#6B655D]">
          Loading hero section configuration...
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <form onSubmit={handleSave} className="space-y-6">
        <AdminPageHeader
          sectionNum="03. HERO"
          title="Hero Section & Schematic"
          subtitle="Configure high-impact headline banners, drafting code schematic, and capability matrices."
          actions={
            <Button
              type="submit"
              variant="primary"
              loading={saving}
              icon={<Save size={14} />}
            >
              SAVE HERO SETTINGS
            </Button>
          }
        />

        {/* Main Headline & CTAs */}
        <AdminCard title="Primary Headlines & Call to Actions" badge="VIEWPORT">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <FormField label="Eyebrow Top Header">
                <TextInput
                  value={hero.eyebrow}
                  onChange={(e) => setHero({ ...hero, eyebrow: e.target.value })}
                  placeholder="e.g. BUILDING DIGITAL EXPERIENCES"
                />
              </FormField>
            </div>

            <FormField label="Headline (Line 1)" required>
              <TextInput
                value={hero.headlineLine1}
                onChange={(e) => setHero({ ...hero, headlineLine1: e.target.value })}
                placeholder="e.g. FULL STACK"
              />
            </FormField>

            <FormField label="Headline (Line 2)" required>
              <TextInput
                value={hero.headlineLine2}
                onChange={(e) => setHero({ ...hero, headlineLine2: e.target.value })}
                placeholder="e.g. DEVELOPER"
              />
            </FormField>

            <div className="sm:col-span-2">
              <FormField label="Sub-Tagline">
                <TextInput
                  value={hero.subTagline}
                  onChange={(e) => setHero({ ...hero, subTagline: e.target.value })}
                  placeholder="e.g. CRAFT. CODE. DEPLOY. IMPACT."
                />
              </FormField>
            </div>

            <FormField label="Primary CTA Label">
              <TextInput
                value={hero.primaryCtaText}
                onChange={(e) => setHero({ ...hero, primaryCtaText: e.target.value })}
                placeholder="e.g. INITIATE TRANSMISSION"
              />
            </FormField>

            <FormField label="Primary CTA URL">
              <TextInput
                value={hero.primaryCtaUrl}
                onChange={(e) => setHero({ ...hero, primaryCtaUrl: e.target.value })}
                placeholder="e.g. #contact"
              />
            </FormField>

            <FormField label="Secondary CTA Label">
              <TextInput
                value={hero.secondaryCtaText}
                onChange={(e) => setHero({ ...hero, secondaryCtaText: e.target.value })}
                placeholder="e.g. DOWNLOAD CV"
              />
            </FormField>

            <FormField label="Secondary CTA URL">
              <TextInput
                value={hero.secondaryCtaUrl}
                onChange={(e) => setHero({ ...hero, secondaryCtaUrl: e.target.value })}
                placeholder="e.g. /Rakibul_Hasan_CV.pdf"
              />
            </FormField>
          </div>
        </AdminCard>

        {/* Interactive Schematic Code Editor & Live Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7">
            <AdminCard title="Hero Blueprint Code Lines (Left Column Code Mode)" badge="EDITOR">
              <div className="space-y-3">
                {(hero.codeLines || []).map((line, lineIdx) => (
                  <div
                    key={line.id || lineIdx}
                    className="p-3 bg-[#FAF8F5] dark:bg-[#141416] border border-[#121212]/20 dark:border-[#383530] rounded-xs space-y-2"
                  >
                    <div className="flex items-center justify-between pb-1 border-b border-[#121212]/10 dark:border-[#383530]">
                      <span className="font-mono text-[10px] font-bold text-[#6B655D] dark:text-[#9A9188]">
                        LINE {line.num}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      {line.tokens.map((token, tokIdx) => (
                        <div key={tokIdx} className="flex items-center gap-2">
                          <input
                            type="text"
                            value={token.text}
                            onChange={(e) => handleUpdateCodeLine(lineIdx, tokIdx, "text", e.target.value)}
                            className="flex-1 px-2.5 py-1 bg-[#F5F0EE] dark:bg-[#18181A] border border-[#121212]/20 dark:border-[#383530] text-[#121212] dark:text-[#FAF8F5] font-mono text-[11.5px] focus:outline-none focus:border-[#121212] dark:focus:border-[#D4AF37]"
                          />
                          <input
                            type="color"
                            value={token.color || "#121212"}
                            onChange={(e) => handleUpdateCodeLine(lineIdx, tokIdx, "color", e.target.value)}
                            className="w-7 h-7 p-0.5 border border-[#121212]/30 dark:border-[#383530] rounded-xs cursor-pointer bg-white dark:bg-[#18181A]"
                            title="Token color"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </AdminCard>
          </div>

          {/* Live Code Preview */}
          <div className="lg:col-span-5">
            <AdminCard title="Live Blueprint Terminal Preview" badge="SIMULATION">
              <div className="p-4 bg-[#FAF8F5] dark:bg-[#141416] border border-[#121212] dark:border-[#383530] text-[#121212] dark:text-[#FAF8F5] rounded-xs font-mono text-[12px] space-y-1.5 shadow-inner">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#121212]/15 dark:border-[#383530] text-[10px] text-[#6B655D] dark:text-[#9A9188]">
                  <span className="flex items-center gap-1.5">
                    <Terminal size={11} />
                    <span>blueprint_arch.ts</span>
                  </span>
                  <span>PREVIEW</span>
                </div>

                {(hero.codeLines || []).map((line) => (
                  <div key={line.id} className="flex items-baseline space-x-3 leading-relaxed">
                    <span className="text-[#8A8178] dark:text-[#9A9188] select-none text-[10px] w-4 text-right">
                      {line.num}
                    </span>
                    <div>
                      {line.tokens.map((t, idx) => (
                        <span key={idx} style={{ color: t.color || "#121212" }}>
                          {t.text}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </AdminCard>
          </div>
        </div>

        {/* Architecture Statistics */}
        <AdminCard title="Architectural Metrics (Stats Tab)" badge="STATS">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {hero.metrics.map((metric, idx) => (
              <div key={metric.id || idx} className="p-3 bg-[#F5F0EE] dark:bg-[#141416] border border-[#121212]/20 dark:border-[#383530] rounded-xs space-y-2 transition-colors">
                <FormField label={`Metric ${idx + 1} Label`}>
                  <TextInput
                    value={metric.label}
                    onChange={(e) => handleUpdateMetric(idx, "label", e.target.value)}
                    placeholder="e.g. EXPERIENCE"
                  />
                </FormField>

                <FormField label="Value">
                  <TextInput
                    value={metric.val}
                    onChange={(e) => handleUpdateMetric(idx, "val", e.target.value)}
                    placeholder="e.g. 3+ YRS"
                    className="font-serif font-bold text-base"
                  />
                </FormField>

                <FormField label="Detail">
                  <TextInput
                    value={metric.detail}
                    onChange={(e) => handleUpdateMetric(idx, "detail", e.target.value)}
                    placeholder="e.g. Full Stack Development"
                  />
                </FormField>
              </div>
            ))}
          </div>
        </AdminCard>

        {/* Core Capabilities List */}
        <AdminCard title="Core Capabilities Matrix (5 Specs)" badge="SPECIFICATIONS">
          <div className="space-y-3">
            {hero.capabilities.map((cap, idx) => (
              <div
                key={cap.id || idx}
                className="grid grid-cols-1 sm:grid-cols-12 gap-3 p-3 bg-[#F5F0EE] dark:bg-[#141416] border border-[#121212]/20 dark:border-[#383530] rounded-xs items-center transition-colors"
              >
                <div className="sm:col-span-2">
                  <FormField label="Number">
                    <TextInput
                      value={cap.num}
                      onChange={(e) => handleUpdateCapability(idx, "num", e.target.value)}
                      placeholder="01"
                    />
                  </FormField>
                </div>

                <div className="sm:col-span-6">
                  <FormField label="Capability Label">
                    <TextInput
                      value={cap.label}
                      onChange={(e) => handleUpdateCapability(idx, "label", e.target.value)}
                      placeholder="e.g. WEB APPLICATIONS"
                    />
                  </FormField>
                </div>

                <div className="sm:col-span-4">
                  <FormField label="Tag">
                    <TextInput
                      value={cap.tag}
                      onChange={(e) => handleUpdateCapability(idx, "tag", e.target.value)}
                      placeholder="e.g. FRONTEND"
                    />
                  </FormField>
                </div>
              </div>
            ))}
          </div>
        </AdminCard>
      </form>
    </AdminLayout>
  );
}
