"use client";

import React, { useState, useEffect } from "react";
import { Plus, Edit, Trash2, CheckCircle2, XCircle, Code2, Palette } from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminTable, Column } from "@/components/admin/AdminTable";
import { AdminModal } from "@/components/admin/AdminModal";
import { ConfirmModal } from "@/components/admin/ConfirmModal";
import { FormField, TextInput, SelectInput, SwitchToggle, Button } from "@/components/admin/FormControls";
import { useToast } from "@/components/admin/AdminToast";
import { SkillItem, SkillCategory } from "@/types/cms";

const PRESET_COLORS = [
  "#3178C6", // TypeScript Blue
  "#F7DF1E", // JS Yellow
  "#61DAFB", // React Cyan
  "#000000", // Next.js Black
  "#38BDF8", // Tailwind Sky
  "#5FA04E", // Node Green
  "#4169E1", // Postgres Blue
  "#47A248", // Mongo Green
  "#2496ED", // Docker Blue
  "#10A37F", // OpenAI Teal
  "#B8860B", // Vintage Gold
  "#DC2626", // Red Accent
];

export default function SkillsAdminPage() {
  const [skills, setSkills] = useState<SkillItem[]>([]);
  const [categories, setCategories] = useState<SkillCategory[]>([]);
  const [activeCategoryTab, setActiveCategoryTab] = useState<string>("all");
  const [loading, setLoading] = useState(true);

  // Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [editingSkill, setEditingSkill] = useState<Partial<SkillItem> | null>(null);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const { success, error } = useToast();

  const fetchSkills = async () => {
    try {
      const res = await fetch("/api/admin/skills");
      if (res.ok) {
        const data = await res.json();
        setSkills(data.skills || []);
        setCategories(data.categories || []);
      }
    } catch {
      error("Failed to load skills matrix.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSkills();
  }, []);

  const handleOpenNew = () => {
    setEditingSkill({
      name: "",
      categoryId: categories[0]?.id || "languages",
      level: "Expert",
      yearsOfExperience: 2,
      brandColor: "#3178C6",
      showInMarquee: true,
      enabled: true,
      sortOrder: skills.length + 1,
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (skill: SkillItem) => {
    setEditingSkill({ ...skill });
    setModalOpen(true);
  };

  const handleSaveSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSkill || !editingSkill.name) {
      error("Skill name is required.");
      return;
    }

    setSaving(true);
    try {
      const isNew = !editingSkill.id;
      const res = await fetch("/api/admin/skills", {
        method: isNew ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "skill", item: editingSkill }),
      });

      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || "Failed to save skill.");
      }

      setSkills(data.skills);
      success(isNew ? "New skill added." : "Skill updated.");
      setModalOpen(false);
      setEditingSkill(null);
    } catch (err: any) {
      error(err.message || "Failed to save skill.");
    } finally {
      setSaving(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTargetId) return;

    try {
      const res = await fetch(`/api/admin/skills?id=${deleteTargetId}&type=skill`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || "Failed to delete skill.");
      }
      setSkills(data.skills);
      success("Skill removed successfully.");
    } catch (err: any) {
      error(err.message || "Failed to delete skill.");
    } finally {
      setDeleteTargetId(null);
    }
  };

  const handleToggleStatus = async (skill: SkillItem, field: "enabled" | "showInMarquee") => {
    const updatedSkill = { ...skill, [field]: !skill[field] };
    try {
      const res = await fetch("/api/admin/skills", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "skill", item: updatedSkill }),
      });
      const data = await res.json();
      if (res.ok) {
        setSkills(data.skills);
        success(`Skill ${field === "enabled" ? "visibility" : "marquee"} updated.`);
      }
    } catch {
      error("Failed to update status.");
    }
  };

  const displayedSkills =
    activeCategoryTab === "all"
      ? skills
      : skills.filter((s) => s.categoryId === activeCategoryTab);

  const filterTabs = [
    { id: "all", label: "ALL SKILLS", count: skills.length },
    ...categories.map((c) => ({
      id: c.id,
      label: c.title.toUpperCase(),
      count: skills.filter((s) => s.categoryId === c.id).length,
    })),
  ];

  const columns: Column<SkillItem>[] = [
    {
      key: "name",
      header: "SKILL NAME",
      sortable: true,
      render: (item) => (
        <div className="flex items-center gap-2.5">
          <div
            className="w-3.5 h-3.5 rounded-xs border border-[#121212]/30 dark:border-[#383530] shrink-0 shadow-xs"
            style={{ backgroundColor: item.brandColor || "#121212" }}
          />
          <span className="font-mono font-bold text-[13px] text-[#121212] dark:text-[#FAF8F5]">{item.name}</span>
        </div>
      ),
    },
    {
      key: "categoryId",
      header: "CATEGORY",
      sortable: true,
      render: (item) => {
        const cat = categories.find((c) => c.id === item.categoryId);
        return (
          <span className="font-mono text-[10.5px] uppercase text-[#6B655D] dark:text-[#9A9188]">
            {cat ? cat.title : item.categoryId}
          </span>
        );
      },
    },
    {
      key: "level",
      header: "PROFICIENCY",
      sortable: true,
      render: (item) => (
        <span className="px-2 py-0.5 bg-[#F5F0EE] dark:bg-[#1C1C1F] border border-[#121212]/20 dark:border-[#383530] text-[10px] font-mono font-medium text-[#121212] dark:text-[#FAF8F5] rounded-xs">
          {item.level}
        </span>
      ),
    },
    {
      key: "showInMarquee",
      header: "MARQUEE",
      render: (item) => (
        <button
          onClick={() => handleToggleStatus(item, "showInMarquee")}
          className={`px-2 py-0.5 text-[9.5px] font-mono font-bold uppercase rounded-xs cursor-pointer ${
            item.showInMarquee
              ? "bg-[#16A34A]/10 text-[#16A34A] border border-[#16A34A]/30"
              : "bg-[#6B655D]/10 text-[#6B655D] border border-[#6B655D]/30"
          }`}
        >
          {item.showInMarquee ? "ON MARQUEE" : "OFF"}
        </button>
      ),
    },
    {
      key: "enabled",
      header: "STATUS",
      render: (item) => (
        <button
          onClick={() => handleToggleStatus(item, "enabled")}
          className={`px-2 py-0.5 text-[9.5px] font-mono font-bold uppercase rounded-xs cursor-pointer ${
            item.enabled
              ? "bg-[#16A34A]/10 text-[#16A34A] border border-[#16A34A]/30"
              : "bg-[#DC2626]/10 text-[#DC2626] border border-[#DC2626]/30"
          }`}
        >
          {item.enabled ? "ACTIVE" : "DISABLED"}
        </button>
      ),
    },
  ];

  return (
    <AdminLayout>
      <AdminPageHeader
        sectionNum="05. SKILLS"
        title="Skills & Technical Arsenal"
        subtitle="Manage engineering tools, framework proficiencies, categories, and velocity marquee displays."
        actions={
          <Button variant="primary" onClick={handleOpenNew} icon={<Plus size={14} />}>
            ADD NEW SKILL
          </Button>
        }
      />

      <AdminTable
        columns={columns}
        data={displayedSkills}
        searchKeys={["name", "level", "categoryId"]}
        searchPlaceholder="Search skill name, level, category..."
        filterTabs={filterTabs}
        activeFilterTab={activeCategoryTab}
        onFilterTabChange={setActiveCategoryTab}
        onAddNew={handleOpenNew}
        addNewLabel="+ ADD SKILL"
        keyExtractor={(item) => item.id}
        exportFilename="technical-skills"
        actions={(item) => (
          <div className="flex items-center gap-1">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => handleOpenEdit(item)}
              icon={<Edit size={11} />}
            >
              EDIT
            </Button>
            <Button
              variant="danger"
              size="sm"
              onClick={() => setDeleteTargetId(item.id)}
              icon={<Trash2 size={11} />}
            >
              DEL
            </Button>
          </div>
        )}
      />

      {/* Edit / Add Modal */}
      {editingSkill && (
        <AdminModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          title={editingSkill.id ? "Edit Skill" : "Add New Skill"}
          subtitle="Configure technology stack details and display preferences"
          badge="TECHNICAL MATRIX"
        >
          <form onSubmit={handleSaveSkill} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField label="Skill Name" required>
                <TextInput
                  required
                  value={editingSkill.name || ""}
                  onChange={(e) => setEditingSkill({ ...editingSkill, name: e.target.value })}
                  placeholder="e.g. Next.js 15"
                />
              </FormField>

              <FormField label="Category" required>
                <SelectInput
                  value={editingSkill.categoryId || "languages"}
                  onChange={(e) =>
                    setEditingSkill({ ...editingSkill, categoryId: e.target.value })
                  }
                  options={categories.map((c) => ({ label: c.title, value: c.id }))}
                />
              </FormField>

              <FormField label="Proficiency Level">
                <SelectInput
                  value={editingSkill.level || "Proficient"}
                  onChange={(e) =>
                    setEditingSkill({ ...editingSkill, level: e.target.value as any })
                  }
                  options={[
                    { label: "Expert", value: "Expert" },
                    { label: "Advanced", value: "Advanced" },
                    { label: "Proficient", value: "Proficient" },
                    { label: "Competitive", value: "Competitive" },
                    { label: "Daily Driver", value: "Daily Driver" },
                  ]}
                />
              </FormField>

              <FormField label="Years of Experience">
                <TextInput
                  type="number"
                  min={0}
                  max={20}
                  value={editingSkill.yearsOfExperience || 1}
                  onChange={(e) =>
                    setEditingSkill({
                      ...editingSkill,
                      yearsOfExperience: Number(e.target.value),
                    })
                  }
                />
              </FormField>

              <div className="sm:col-span-2 space-y-2">
                <FormField label="Brand Accent Color">
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={editingSkill.brandColor || "#121212"}
                      onChange={(e) =>
                        setEditingSkill({ ...editingSkill, brandColor: e.target.value })
                      }
                      className="w-9 h-9 p-0.5 border border-[#121212]/30 dark:border-[#383530] rounded-xs cursor-pointer bg-white dark:bg-[#18181A]"
                    />
                    <TextInput
                      value={editingSkill.brandColor || "#121212"}
                      onChange={(e) =>
                        setEditingSkill({ ...editingSkill, brandColor: e.target.value })
                      }
                      placeholder="#3178C6"
                    />
                  </div>
                </FormField>

                {/* Color Presets */}
                <div className="flex items-center gap-1.5 flex-wrap pt-1">
                  <span className="text-[10px] font-mono text-[#6B655D] dark:text-[#9A9188]">Presets:</span>
                  {PRESET_COLORS.map((hex) => (
                    <button
                      key={hex}
                      type="button"
                      onClick={() => setEditingSkill({ ...editingSkill, brandColor: hex })}
                      className="w-5 h-5 rounded-xs border border-[#121212]/30 dark:border-[#383530] hover:scale-110 transition-transform cursor-pointer"
                      style={{ backgroundColor: hex }}
                      title={hex}
                    />
                  ))}
                </div>
              </div>

              <FormField label="Sort Order">
                <TextInput
                  type="number"
                  value={editingSkill.sortOrder || 1}
                  onChange={(e) =>
                    setEditingSkill({ ...editingSkill, sortOrder: Number(e.target.value) })
                  }
                />
              </FormField>
            </div>

            <div className="pt-2 border-t border-[#121212]/15 dark:border-[#383530] space-y-2">
              <SwitchToggle
                label="Show in Velocity Marquee"
                checked={editingSkill.showInMarquee !== false}
                onChange={(checked) =>
                  setEditingSkill({ ...editingSkill, showInMarquee: checked })
                }
                description="Display this skill in the animated continuous marquee banner"
              />

              <SwitchToggle
                label="Enabled & Published"
                checked={editingSkill.enabled !== false}
                onChange={(checked) => setEditingSkill({ ...editingSkill, enabled: checked })}
                description="Make this skill visible across the portfolio website"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-4 border-t border-[#121212]/15 dark:border-[#383530]">
              <Button type="button" variant="secondary" onClick={() => setModalOpen(false)}>
                CANCEL
              </Button>
              <Button type="submit" variant="primary" loading={saving}>
                SAVE SKILL
              </Button>
            </div>
          </form>
        </AdminModal>
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={!!deleteTargetId}
        onClose={() => setDeleteTargetId(null)}
        onConfirm={handleConfirmDelete}
        title="Delete Skill"
        message="Are you sure you want to remove this skill from your technical arsenal?"
      />
    </AdminLayout>
  );
}
