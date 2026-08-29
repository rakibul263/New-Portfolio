"use client";

import React, { useState, useEffect } from "react";
import { Save, Compass, Layers, ArrowUp, ArrowDown } from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminCard } from "@/components/admin/AdminCard";
import { FormField, TextInput, SwitchToggle, Button } from "@/components/admin/FormControls";
import { useToast } from "@/components/admin/AdminToast";
import { NavItem, HomepageSection } from "@/types/cms";

export default function NavigationAdminPage() {
  const [navItems, setNavItems] = useState<NavItem[]>([]);
  const [sections, setSections] = useState<HomepageSection[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { success, error } = useToast();

  const fetchData = async () => {
    try {
      const [navRes, secRes] = await Promise.all([
        fetch("/api/admin/navigation"),
        fetch("/api/admin/sections"),
      ]);

      if (navRes.ok && secRes.ok) {
        const navData = await navRes.json();
        const secData = await secRes.json();
        setNavItems(navData.navigation || []);
        setSections(secData.sections || []);
      }
    } catch {
      error("Failed to load navigation configuration.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSaveAll = async () => {
    setSaving(true);
    try {
      const [navRes, secRes] = await Promise.all([
        fetch("/api/admin/navigation", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ items: navItems }),
        }),
        fetch("/api/admin/sections", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ items: sections }),
        }),
      ]);

      if (!navRes.ok || !secRes.ok) {
        throw new Error("Failed to update navigation and sections.");
      }

      success("Navigation & Homepage section configurations saved.");
    } catch (err: any) {
      error(err.message || "Failed to save settings.");
    } finally {
      setSaving(false);
    }
  };

  const handleMoveSection = (index: number, direction: "up" | "down") => {
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= sections.length) return;

    const newSections = [...sections];
    const temp = newSections[index];
    newSections[index] = newSections[targetIndex];
    newSections[targetIndex] = temp;

    // Update sortOrder
    const updated = newSections.map((s, idx) => ({ ...s, sortOrder: idx + 1 }));
    setSections(updated);
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="py-20 text-center font-mono text-[#6B655D]">
          Loading navigation settings...
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <AdminPageHeader
        sectionNum="16. NAVIGATION"
        title="Navigation & Section Architecture"
        subtitle="Manage responsive top header navigation items and enable, disable, or reorder homepage sections."
        actions={
          <Button variant="primary" loading={saving} onClick={handleSaveAll} icon={<Save size={14} />}>
            SAVE CHANGES
          </Button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column: Navbar Items */}
        <AdminCard
          title="Navbar Menu Items"
          badge="HEADER PILL"
          description="Labels and active triggers for the stationary top navbar"
        >
          <div className="space-y-3">
            {navItems.map((item, idx) => (
              <div
                key={item.id || idx}
                className="p-3.5 bg-[#F5F0EE] border border-[#121212]/20 space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold text-[#8A8178]">
                    SLOT 0{idx + 1}
                  </span>
                  <SwitchToggle
                    label="Active"
                    checked={item.enabled}
                    onChange={(checked) => {
                      const updated = [...navItems];
                      updated[idx] = { ...updated[idx], enabled: checked };
                      setNavItems(updated);
                    }}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <FormField label="Menu Label">
                    <TextInput
                      value={item.label}
                      onChange={(e) => {
                        const updated = [...navItems];
                        updated[idx] = { ...updated[idx], label: e.target.value };
                        setNavItems(updated);
                      }}
                      placeholder="e.g. 01. HOME"
                    />
                  </FormField>

                  <FormField label="Section ID">
                    <TextInput
                      value={item.sectionId}
                      onChange={(e) => {
                        const updated = [...navItems];
                        updated[idx] = { ...updated[idx], sectionId: e.target.value };
                        setNavItems(updated);
                      }}
                      placeholder="e.g. home"
                    />
                  </FormField>
                </div>
              </div>
            ))}
          </div>
        </AdminCard>

        {/* Right Column: Homepage Sections */}
        <AdminCard
          title="Homepage Sections Layout"
          badge="SECTIONS"
          description="Toggle visibility and reorder vertical flow on the homepage"
        >
          <div className="space-y-2.5">
            {sections.map((sec, idx) => (
              <div
                key={sec.id || idx}
                className="p-3.5 bg-[#F5F0EE] dark:bg-[#141416] border border-[#121212]/20 dark:border-[#383530] flex items-center justify-between gap-3 transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-5 h-5 rounded-xs bg-[#121212] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#121212] text-[10px] font-mono font-bold flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <div className="min-w-0">
                    <span className="font-mono font-bold text-[12.5px] text-[#121212] dark:text-[#FAF8F5] block truncate">
                      {sec.name}
                    </span>
                    <span className="font-mono text-[9.5px] text-[#6B655D] dark:text-[#9A9188]">
                      ID: #{sec.sectionId}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => handleMoveSection(idx, "up")}
                    className="p-1 border border-[#121212]/20 dark:border-[#383530] hover:border-[#121212] dark:hover:border-[#FAF8F5] bg-[#FAF8F5] dark:bg-[#18181A] text-[#121212] dark:text-[#FAF8F5] rounded-xs disabled:opacity-25 cursor-pointer"
                    title="Move section up"
                  >
                    <ArrowUp size={13} />
                  </button>

                  <button
                    type="button"
                    disabled={idx === sections.length - 1}
                    onClick={() => handleMoveSection(idx, "down")}
                    className="p-1 border border-[#121212]/20 dark:border-[#383530] hover:border-[#121212] dark:hover:border-[#FAF8F5] bg-[#FAF8F5] dark:bg-[#18181A] text-[#121212] dark:text-[#FAF8F5] rounded-xs disabled:opacity-25 cursor-pointer"
                    title="Move section down"
                  >
                    <ArrowDown size={13} />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const updated = [...sections];
                      updated[idx] = { ...updated[idx], enabled: !updated[idx].enabled };
                      setSections(updated);
                    }}
                    className={`px-2 py-0.5 text-[9.5px] font-mono font-bold uppercase rounded-xs cursor-pointer ${
                      sec.enabled
                        ? "bg-[#16A34A]/10 text-[#16A34A] border border-[#16A34A]/30"
                        : "bg-[#DC2626]/10 text-[#DC2626] border border-[#DC2626]/30"
                    }`}
                  >
                    {sec.enabled ? "ENABLED" : "DISABLED"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </AdminCard>
      </div>
    </AdminLayout>
  );
}
