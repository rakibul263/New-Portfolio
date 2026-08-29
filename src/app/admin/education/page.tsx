"use client";

import React, { useState, useEffect } from "react";
import { Plus, Edit, Trash2, GraduationCap } from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminTable, Column } from "@/components/admin/AdminTable";
import { AdminModal } from "@/components/admin/AdminModal";
import { ConfirmModal } from "@/components/admin/ConfirmModal";
import { FormField, TextInput, TextArea, SwitchToggle, Button } from "@/components/admin/FormControls";
import { useToast } from "@/components/admin/AdminToast";
import { EducationItem } from "@/types/cms";

export default function EducationAdminPage() {
  const [education, setEducation] = useState<EducationItem[]>([]);
  const [loading, setLoading] = useState(true);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingEdu, setEditingEdu] = useState<Partial<EducationItem> | null>(null);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const { success, error } = useToast();

  const fetchEducation = async () => {
    try {
      const res = await fetch("/api/admin/education");
      if (res.ok) {
        const data = await res.json();
        setEducation(data.education || []);
      }
    } catch {
      error("Failed to load academic records.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEducation();
  }, []);

  const handleOpenNew = () => {
    setEditingEdu({
      institution: "",
      degree: "",
      department: "Science",
      period: "2020 - 2024",
      startYear: "2020",
      endYear: "2024",
      currentlyStudying: false,
      resultGpa: "GPA: 5.00",
      description: "",
      sortOrder: education.length + 1,
      published: true,
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (item: EducationItem) => {
    setEditingEdu({ ...item });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingEdu || !editingEdu.institution || !editingEdu.degree) {
      error("Institution and degree are required.");
      return;
    }

    setSaving(true);
    try {
      const isNew = !editingEdu.id;
      const res = await fetch("/api/admin/education", {
        method: isNew ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(isNew ? editingEdu : { item: editingEdu }),
      });

      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || "Failed to save education record.");
      }

      setEducation(data.education);
      success(isNew ? "Academic record added." : "Academic record updated.");
      setModalOpen(false);
      setEditingEdu(null);
    } catch (err: any) {
      error(err.message || "Failed to save academic record.");
    } finally {
      setSaving(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTargetId) return;

    try {
      const res = await fetch(`/api/admin/education?id=${deleteTargetId}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || "Failed to delete entry.");
      }
      setEducation(data.education);
      success("Academic record deleted.");
    } catch (err: any) {
      error(err.message || "Failed to delete entry.");
    } finally {
      setDeleteTargetId(null);
    }
  };

  const columns: Column<EducationItem>[] = [
    {
      key: "degree",
      header: "DEGREE & INSTITUTION",
      sortable: true,
      render: (item) => (
        <div className="space-y-0.5">
          <span className="font-serif font-bold text-[14px] text-[#121212] dark:text-[#FAF8F5] block">
            {item.degree}
          </span>
          <span className="font-mono text-[11px] text-[#6B655D] dark:text-[#9A9188] block">
            {item.institution} {item.department ? `(${item.department})` : ""}
          </span>
        </div>
      ),
    },
    {
      key: "period",
      header: "TIMELINE",
      sortable: true,
      render: (item) => (
        <span className="font-mono text-[10.5px] font-bold text-[#121212] dark:text-[#FAF8F5] bg-[#F5F0EE] dark:bg-[#1C1C1F] px-2 py-0.5 border border-[#121212]/15 dark:border-[#383530] rounded-xs">
          {item.period}
        </span>
      ),
    },
    {
      key: "resultGpa",
      header: "RESULT / GPA",
      render: (item) => (
        <span className="font-mono text-[10.5px] font-bold text-[#16A34A] dark:text-[#4ADE80]">
          {item.resultGpa || (item.currentlyStudying ? "In Progress" : "Completed")}
        </span>
      ),
    },
  ];

  return (
    <AdminLayout>
      <AdminPageHeader
        sectionNum="08. EDUCATION"
        title="Academic Journey & Milestones"
        subtitle="Manage university degrees, college credentials, department concentrations, and GPA metrics."
        actions={
          <Button variant="primary" onClick={handleOpenNew} icon={<Plus size={14} />}>
            ADD MILESTONE
          </Button>
        }
      />

      <AdminTable
        columns={columns}
        data={education}
        searchKeys={["degree", "institution", "department", "period"]}
        searchPlaceholder="Search degrees, institutions, years..."
        onAddNew={handleOpenNew}
        addNewLabel="+ ADD MILESTONE"
        keyExtractor={(item) => item.id}
        exportFilename="academic-education"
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

      {editingEdu && (
        <AdminModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          title={editingEdu.id ? "Edit Academic Milestone" : "Add Academic Milestone"}
          subtitle="Configure degree title, institution, department, and timeline duration"
          badge="ACADEMIC BACKGROUND"
        >
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <FormField label="Degree / Certificate Name" required>
                  <TextInput
                    required
                    value={editingEdu.degree || ""}
                    onChange={(e) => setEditingEdu({ ...editingEdu, degree: e.target.value })}
                    placeholder="e.g. B.Sc. in Computer Science & Engineering"
                  />
                </FormField>
              </div>

              <FormField label="Institution / University" required>
                <TextInput
                  required
                  value={editingEdu.institution || ""}
                  onChange={(e) =>
                    setEditingEdu({ ...editingEdu, institution: e.target.value })
                  }
                  placeholder="e.g. Daffodil International University (DIU)"
                />
              </FormField>

              <FormField label="Department / Discipline">
                <TextInput
                  value={editingEdu.department || ""}
                  onChange={(e) =>
                    setEditingEdu({ ...editingEdu, department: e.target.value })
                  }
                  placeholder="e.g. CSE or Science"
                />
              </FormField>

              <FormField label="Timeline Period String">
                <TextInput
                  value={editingEdu.period || ""}
                  onChange={(e) => setEditingEdu({ ...editingEdu, period: e.target.value })}
                  placeholder="e.g. 2023 - 2026"
                />
              </FormField>

              <FormField label="Result / CGPA / Grade">
                <TextInput
                  value={editingEdu.resultGpa || ""}
                  onChange={(e) =>
                    setEditingEdu({ ...editingEdu, resultGpa: e.target.value })
                  }
                  placeholder="e.g. GPA: 5.00 or CGPA: 3.85"
                />
              </FormField>

              <div className="sm:col-span-2">
                <SwitchToggle
                  label="Currently Pursuing this Degree"
                  checked={!!editingEdu.currentlyStudying}
                  onChange={(checked) =>
                    setEditingEdu({ ...editingEdu, currentlyStudying: checked })
                  }
                />
              </div>

              <div className="sm:col-span-2">
                <FormField label="Details / Focus Summary">
                  <TextArea
                    rows={2}
                    value={editingEdu.description || ""}
                    onChange={(e) =>
                      setEditingEdu({ ...editingEdu, description: e.target.value })
                    }
                    placeholder="e.g. Currently Pursuing • Focus on Software Engineering & Problem Solving"
                  />
                </FormField>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-4 border-t border-[#121212]/15 dark:border-[#383530]">
              <Button type="button" variant="secondary" onClick={() => setModalOpen(false)}>
                CANCEL
              </Button>
              <Button type="submit" variant="primary" loading={saving}>
                SAVE MILESTONE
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
        title="Delete Academic Milestone"
        message="Are you sure you want to remove this academic degree entry?"
      />
    </AdminLayout>
  );
}
