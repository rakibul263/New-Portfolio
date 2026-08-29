"use client";

import React, { useState, useEffect } from "react";
import { Plus, Edit, Trash2, Briefcase } from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminTable, Column } from "@/components/admin/AdminTable";
import { AdminModal } from "@/components/admin/AdminModal";
import { ConfirmModal } from "@/components/admin/ConfirmModal";
import { FormField, TextInput, TextArea, SelectInput, SwitchToggle, TagsInput, Button } from "@/components/admin/FormControls";
import { useToast } from "@/components/admin/AdminToast";
import { ExperienceItem } from "@/types/cms";

export default function ExperienceAdminPage() {
  const [experience, setExperience] = useState<ExperienceItem[]>([]);
  const [loading, setLoading] = useState(true);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingExp, setEditingExp] = useState<Partial<ExperienceItem> | null>(null);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const { success, error } = useToast();

  const fetchExperience = async () => {
    try {
      const res = await fetch("/api/admin/experience");
      if (res.ok) {
        const data = await res.json();
        setExperience(data.experience || []);
      }
    } catch {
      error("Failed to load experience records.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExperience();
  }, []);

  const handleOpenNew = () => {
    setEditingExp({
      company: "",
      position: "",
      employmentType: "Full-time",
      location: "Remote",
      startDate: "2024-01",
      endDate: "",
      currentlyWorking: true,
      description: "",
      responsibilities: ["Architecting scalable backend services", "Developing frontend component systems"],
      technologies: ["Next.js", "TypeScript", "Node.js"],
      sortOrder: experience.length + 1,
      published: true,
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (item: ExperienceItem) => {
    setEditingExp({ ...item });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingExp || !editingExp.company || !editingExp.position) {
      error("Company and position are required.");
      return;
    }

    setSaving(true);
    try {
      const isNew = !editingExp.id;
      const res = await fetch("/api/admin/experience", {
        method: isNew ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(isNew ? editingExp : { item: editingExp }),
      });

      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || "Failed to save experience.");
      }

      setExperience(data.experience);
      success(isNew ? "Experience entry created." : "Experience updated.");
      setModalOpen(false);
      setEditingExp(null);
    } catch (err: any) {
      error(err.message || "Failed to save experience.");
    } finally {
      setSaving(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTargetId) return;

    try {
      const res = await fetch(`/api/admin/experience?id=${deleteTargetId}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || "Failed to delete experience.");
      }
      setExperience(data.experience);
      success("Experience removed.");
    } catch (err: any) {
      error(err.message || "Failed to delete experience.");
    } finally {
      setDeleteTargetId(null);
    }
  };

  const columns: Column<ExperienceItem>[] = [
    {
      key: "position",
      header: "POSITION & COMPANY",
      sortable: true,
      render: (item) => (
        <div className="space-y-0.5">
          <span className="font-serif font-bold text-[14px] text-[#121212] dark:text-[#FAF8F5] block">
            {item.position}
          </span>
          <span className="font-mono text-[11px] text-[#6B655D] dark:text-[#9A9188] block">
            {item.company} • {item.location}
          </span>
        </div>
      ),
    },
    {
      key: "startDate",
      header: "TIMELINE",
      sortable: true,
      render: (item) => (
        <span className="font-mono text-[10.5px] font-bold text-[#121212] dark:text-[#FAF8F5] bg-[#F5F0EE] dark:bg-[#1C1C1F] px-2 py-0.5 border border-[#121212]/15 dark:border-[#383530] rounded-xs">
          {item.startDate} — {item.currentlyWorking ? "PRESENT" : item.endDate || "N/A"}
        </span>
      ),
    },
    {
      key: "employmentType",
      header: "TYPE",
      render: (item) => (
        <span className="font-mono text-[10px] text-[#6B655D] dark:text-[#9A9188] uppercase">
          {item.employmentType}
        </span>
      ),
    },
  ];

  return (
    <AdminLayout>
      <AdminPageHeader
        sectionNum="07. EXPERIENCE"
        title="Work History & Engineering Roles"
        subtitle="Manage professional engineering positions, client consulting engagements, and timeline records."
        actions={
          <Button variant="primary" onClick={handleOpenNew} icon={<Plus size={14} />}>
            ADD EXPERIENCE
          </Button>
        }
      />

      <AdminTable
        columns={columns}
        data={experience}
        searchKeys={["company", "position", "description", "location"]}
        searchPlaceholder="Search positions, companies, roles..."
        onAddNew={handleOpenNew}
        addNewLabel="+ ADD EXPERIENCE"
        keyExtractor={(item) => item.id}
        exportFilename="work-experience"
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

      {editingExp && (
        <AdminModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          title={editingExp.id ? "Edit Work Experience" : "Add Work Experience"}
          subtitle="Configure company details, employment dates, responsibilities, and technologies"
          badge="CAREER RECORD"
          maxWidth="2xl"
        >
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField label="Company / Client Name" required>
                <TextInput
                  required
                  value={editingExp.company || ""}
                  onChange={(e) => setEditingExp({ ...editingExp, company: e.target.value })}
                  placeholder="e.g. Nexus Labs"
                />
              </FormField>

              <FormField label="Position / Title" required>
                <TextInput
                  required
                  value={editingExp.position || ""}
                  onChange={(e) => setEditingExp({ ...editingExp, position: e.target.value })}
                  placeholder="e.g. Senior Full Stack Engineer"
                />
              </FormField>

              <FormField label="Employment Type">
                <SelectInput
                  value={editingExp.employmentType || "Full-time"}
                  onChange={(e) =>
                    setEditingExp({ ...editingExp, employmentType: e.target.value as any })
                  }
                  options={[
                    { label: "Full-time", value: "Full-time" },
                    { label: "Part-time", value: "Part-time" },
                    { label: "Contract", value: "Contract" },
                    { label: "Remote", value: "Remote" },
                    { label: "Freelance", value: "Freelance" },
                  ]}
                />
              </FormField>

              <FormField label="Location">
                <TextInput
                  value={editingExp.location || "Remote"}
                  onChange={(e) => setEditingExp({ ...editingExp, location: e.target.value })}
                  placeholder="e.g. Remote / Dhaka"
                />
              </FormField>

              <FormField label="Start Date">
                <TextInput
                  value={editingExp.startDate || ""}
                  onChange={(e) => setEditingExp({ ...editingExp, startDate: e.target.value })}
                  placeholder="e.g. 2023-01 or Jan 2023"
                />
              </FormField>

              <FormField label="End Date">
                <TextInput
                  disabled={editingExp.currentlyWorking}
                  value={editingExp.endDate || ""}
                  onChange={(e) => setEditingExp({ ...editingExp, endDate: e.target.value })}
                  placeholder="e.g. 2024-12 or Present"
                />
              </FormField>

              <div className="sm:col-span-2">
                <SwitchToggle
                  label="Currently Working in this Role"
                  checked={!!editingExp.currentlyWorking}
                  onChange={(checked) =>
                    setEditingExp({
                      ...editingExp,
                      currentlyWorking: checked,
                      endDate: checked ? "" : editingExp.endDate,
                    })
                  }
                />
              </div>

              <div className="sm:col-span-2">
                <FormField label="Role Overview / Description">
                  <TextArea
                    rows={2}
                    value={editingExp.description || ""}
                    onChange={(e) =>
                      setEditingExp({ ...editingExp, description: e.target.value })
                    }
                    placeholder="Summary of scope and deliverables..."
                  />
                </FormField>
              </div>

              <div className="sm:col-span-2">
                <FormField label="Key Responsibilities (List)">
                  <TagsInput
                    tags={editingExp.responsibilities || []}
                    onChange={(r) => setEditingExp({ ...editingExp, responsibilities: r })}
                    placeholder="Add key responsibility and press Enter..."
                  />
                </FormField>
              </div>

              <div className="sm:col-span-2">
                <FormField label="Technologies Used">
                  <TagsInput
                    tags={editingExp.technologies || []}
                    onChange={(t) => setEditingExp({ ...editingExp, technologies: t })}
                    placeholder="Add technology tag..."
                  />
                </FormField>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-4 border-t border-[#121212]/15 dark:border-[#383530]">
              <Button type="button" variant="secondary" onClick={() => setModalOpen(false)}>
                CANCEL
              </Button>
              <Button type="submit" variant="primary" loading={saving}>
                SAVE EXPERIENCE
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
        title="Delete Experience Entry"
        message="Are you sure you want to delete this career experience record?"
      />
    </AdminLayout>
  );
}
