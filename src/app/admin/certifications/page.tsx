"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Plus, Edit, Trash2, Award, ExternalLink } from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminTable, Column } from "@/components/admin/AdminTable";
import { AdminModal } from "@/components/admin/AdminModal";
import { ConfirmModal } from "@/components/admin/ConfirmModal";
import { FormField, TextInput, TextArea, TagsInput, Button } from "@/components/admin/FormControls";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import { useToast } from "@/components/admin/AdminToast";
import { CertificationItem } from "@/types/cms";

export default function CertificationsAdminPage() {
  const [certifications, setCertifications] = useState<CertificationItem[]>([]);
  const [loading, setLoading] = useState(true);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingCert, setEditingCert] = useState<Partial<CertificationItem> | null>(null);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const { success, error } = useToast();

  const fetchCertifications = async () => {
    try {
      const res = await fetch("/api/admin/certifications");
      if (res.ok) {
        const data = await res.json();
        setCertifications(data.certifications || []);
      }
    } catch {
      error("Failed to load certifications.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCertifications();
  }, []);

  const handleOpenNew = () => {
    setEditingCert({
      title: "",
      issuer: "",
      platform: "Coursera",
      recipient: "Md Rakibul Hasan",
      date: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }),
      credentialId: "",
      credentialUrl: "",
      image: "/certificates/udemy-git-github.png",
      badge: "VERIFIED CERTIFICATE",
      badgeClass: "text-[#052FAD] bg-[#052FAD]/10 border-[#052FAD]/25",
      description: "",
      skills: ["Git", "Cloud"],
      sortOrder: certifications.length + 1,
      published: true,
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (cert: CertificationItem) => {
    setEditingCert({ ...cert });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCert || !editingCert.title || !editingCert.issuer) {
      error("Title and issuer are required.");
      return;
    }

    setSaving(true);
    try {
      const isNew = !editingCert.id;
      const res = await fetch("/api/admin/certifications", {
        method: isNew ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(isNew ? editingCert : { item: editingCert }),
      });

      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || "Failed to save certification.");
      }

      setCertifications(data.certifications);
      success(isNew ? "Certification created." : "Certification updated.");
      setModalOpen(false);
      setEditingCert(null);
    } catch (err: any) {
      error(err.message || "Failed to save certification.");
    } finally {
      setSaving(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTargetId) return;

    try {
      const res = await fetch(`/api/admin/certifications?id=${deleteTargetId}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || "Failed to delete certification.");
      }
      setCertifications(data.certifications);
      success("Certification removed.");
    } catch (err: any) {
      error(err.message || "Failed to delete certification.");
    } finally {
      setDeleteTargetId(null);
    }
  };

  const columns: Column<CertificationItem>[] = [
    {
      key: "title",
      header: "CERTIFICATION & ISSUER",
      sortable: true,
      render: (item) => (
        <div className="flex items-center gap-3">
          <div className="relative w-12 h-9 border border-[#121212]/20 dark:border-[#383530] bg-white dark:bg-[#18181A] rounded-xs overflow-hidden shrink-0">
            {item.image ? (
              <Image src={item.image} alt={item.title} fill unoptimized className="object-cover" />
            ) : (
              <Award className="w-full h-full p-2 text-[#6B655D] dark:text-[#9A9188]" />
            )}
          </div>
          <div className="space-y-0.5 min-w-0">
            <span className="font-serif font-bold text-[13.5px] text-[#121212] dark:text-[#FAF8F5] block truncate max-w-sm">
              {item.title}
            </span>
            <span className="font-mono text-[10.5px] text-[#6B655D] dark:text-[#9A9188] block">
              {item.issuer} • {item.platform}
            </span>
          </div>
        </div>
      ),
    },
    {
      key: "credentialId",
      header: "CREDENTIAL ID",
      render: (item) => (
        <span className="font-mono text-[10.5px] text-[#121212] dark:text-[#FAF8F5] font-semibold">
          {item.credentialId || "N/A"}
        </span>
      ),
    },
    {
      key: "date",
      header: "ISSUE DATE",
      sortable: true,
      render: (item) => <span className="font-mono text-[10.5px] text-[#6B655D] dark:text-[#9A9188]">{item.date}</span>,
    },
  ];

  return (
    <AdminLayout>
      <AdminPageHeader
        sectionNum="09. CERTIFICATES"
        title="Industry Accreditations & Certifications"
        subtitle="Manage verified technical certificates from Udemy, AWS, Coursera, IBM, and HackerRank."
        actions={
          <Button variant="primary" onClick={handleOpenNew} icon={<Plus size={14} />}>
            ADD CERTIFICATION
          </Button>
        }
      />

      <AdminTable
        columns={columns}
        data={certifications}
        searchKeys={["title", "issuer", "platform", "credentialId", "skills"]}
        searchPlaceholder="Search certificates by title, issuer, skills..."
        onAddNew={handleOpenNew}
        addNewLabel="+ ADD CERTIFICATE"
        keyExtractor={(item) => item.id}
        exportFilename="verified-certifications"
        actions={(item) => (
          <div className="flex items-center gap-1">
            {item.credentialUrl && (
              <a
                href={item.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 border border-[#121212]/20 dark:border-[#383530] hover:border-[#121212] dark:hover:border-[#FAF8F5] text-[#121212] dark:text-[#FAF8F5] bg-[#FAF8F5] dark:bg-[#18181A] rounded-xs transition-colors"
                title="Verify certificate online"
              >
                <ExternalLink size={12} />
              </a>
            )}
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

      {editingCert && (
        <AdminModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          title={editingCert.id ? "Edit Certificate" : "Add Certificate"}
          subtitle="Configure credential ID, verification URL, certificate photo, and skills tags"
          badge="VERIFIED CREDENTIAL"
          maxWidth="3xl"
        >
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <FormField label="Certificate Title" required>
                  <TextInput
                    required
                    value={editingCert.title || ""}
                    onChange={(e) => setEditingCert({ ...editingCert, title: e.target.value })}
                    placeholder="e.g. AWS Academy Graduate - Cloud Foundations"
                  />
                </FormField>
              </div>

              <FormField label="Issuing Organization" required>
                <TextInput
                  required
                  value={editingCert.issuer || ""}
                  onChange={(e) => setEditingCert({ ...editingCert, issuer: e.target.value })}
                  placeholder="e.g. AWS Academy or Anisul Islam"
                />
              </FormField>

              <FormField label="Platform Name">
                <TextInput
                  value={editingCert.platform || ""}
                  onChange={(e) => setEditingCert({ ...editingCert, platform: e.target.value })}
                  placeholder="e.g. Credly / AWS, Coursera, Udemy"
                />
              </FormField>

              <FormField label="Issue Date String">
                <TextInput
                  value={editingCert.date || ""}
                  onChange={(e) => setEditingCert({ ...editingCert, date: e.target.value })}
                  placeholder="e.g. 25 Apr, 2025 • 20 Hours"
                />
              </FormField>

              <FormField label="Credential ID">
                <TextInput
                  value={editingCert.credentialId || ""}
                  onChange={(e) =>
                    setEditingCert({ ...editingCert, credentialId: e.target.value })
                  }
                  placeholder="e.g. UC-fcb4dc84-c3e2-4116"
                />
              </FormField>

              <div className="sm:col-span-2">
                <FormField label="Verification / Credential URL">
                  <TextInput
                    value={editingCert.credentialUrl || ""}
                    onChange={(e) =>
                      setEditingCert({ ...editingCert, credentialUrl: e.target.value })
                    }
                    placeholder="https://www.credly.com/go/..."
                  />
                </FormField>
              </div>

              <div className="sm:col-span-2">
                <ImageUploadField
                  label="Certificate Image / Proof"
                  value={editingCert.image || ""}
                  onChange={(url) => setEditingCert({ ...editingCert, image: url })}
                  aspectRatio="landscape"
                  helperText="Display image of the verified certificate card"
                />
              </div>

              <FormField label="Badge Text">
                <TextInput
                  value={editingCert.badge || ""}
                  onChange={(e) => setEditingCert({ ...editingCert, badge: e.target.value })}
                  placeholder="e.g. AWS ACADEMY GRADUATE"
                />
              </FormField>

              <FormField label="Badge CSS Classes">
                <TextInput
                  value={editingCert.badgeClass || ""}
                  onChange={(e) =>
                    setEditingCert({ ...editingCert, badgeClass: e.target.value })
                  }
                  placeholder="text-[#FF9900] bg-[#FF9900]/10 border-[#FF9900]/25"
                />
              </FormField>

              <div className="sm:col-span-2">
                <FormField label="Course Description & Scope">
                  <TextArea
                    rows={2}
                    value={editingCert.description || ""}
                    onChange={(e) =>
                      setEditingCert({ ...editingCert, description: e.target.value })
                    }
                    placeholder="Overview of curriculum and competencies acquired..."
                  />
                </FormField>
              </div>

              <div className="sm:col-span-2">
                <FormField label="Skills & Tags">
                  <TagsInput
                    tags={editingCert.skills || []}
                    onChange={(s) => setEditingCert({ ...editingCert, skills: s })}
                    placeholder="Add skill tag (e.g. Git, AWS, Cloud)..."
                  />
                </FormField>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-4 border-t border-[#121212]/15 dark:border-[#383530]">
              <Button type="button" variant="secondary" onClick={() => setModalOpen(false)}>
                CANCEL
              </Button>
              <Button type="submit" variant="primary" loading={saving}>
                SAVE CERTIFICATION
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
        title="Delete Certification"
        message="Are you sure you want to permanently delete this verified credential?"
      />
    </AdminLayout>
  );
}
