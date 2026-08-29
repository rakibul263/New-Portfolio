"use client";

import React, { useState, useEffect } from "react";
import { Plus, Edit, Trash2, MessageSquareQuote, Star } from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminTable, Column } from "@/components/admin/AdminTable";
import { AdminModal } from "@/components/admin/AdminModal";
import { FormField, TextInput, TextArea, SelectInput, SwitchToggle, Button } from "@/components/admin/FormControls";
import { useToast } from "@/components/admin/AdminToast";
import { TestimonialItem } from "@/types/cms";

export default function TestimonialsAdminPage() {
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [loading, setLoading] = useState(true);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Partial<TestimonialItem> | null>(null);
  const [saving, setSaving] = useState(false);
  const { success, error } = useToast();

  const fetchTestimonials = async () => {
    try {
      const res = await fetch("/api/admin/testimonials");
      if (res.ok) {
        const data = await res.json();
        setTestimonials(data.testimonials || []);
      }
    } catch {
      error("Failed to load testimonials.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const handleOpenNew = () => {
    setEditingItem({
      name: "",
      role: "CTO / Lead Engineer",
      company: "",
      avatar: "",
      text: "",
      rating: 5,
      profileUrl: "",
      sortOrder: testimonials.length + 1,
      published: true,
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (item: TestimonialItem) => {
    setEditingItem({ ...item });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem || !editingItem.name || !editingItem.text) {
      error("Name and testimonial text are required.");
      return;
    }

    setSaving(true);
    try {
      const isNew = !editingItem.id;
      const res = await fetch("/api/admin/testimonials", {
        method: isNew ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(isNew ? editingItem : { item: editingItem }),
      });

      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || "Failed to save testimonial.");
      }

      setTestimonials(data.testimonials);
      success(isNew ? "Testimonial added." : "Testimonial updated.");
      setModalOpen(false);
      setEditingItem(null);
    } catch (err: any) {
      error(err.message || "Failed to save testimonial.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this testimonial?")) return;

    try {
      const res = await fetch(`/api/admin/testimonials?id=${id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || "Failed to delete testimonial.");
      }
      setTestimonials(data.testimonials);
      success("Testimonial removed.");
    } catch (err: any) {
      error(err.message || "Failed to delete testimonial.");
    }
  };

  const columns: Column<TestimonialItem>[] = [
    {
      key: "name",
      header: "PERSON & ROLE",
      sortable: true,
      render: (item) => (
        <div className="space-y-0.5">
          <span className="font-serif font-bold text-[13.5px] text-[#121212] dark:text-[#FAF8F5] block">
            {item.name}
          </span>
          <span className="font-mono text-[10.5px] text-[#6B655D] dark:text-[#9A9188] block">
            {item.role} {item.company ? `@ ${item.company}` : ""}
          </span>
        </div>
      ),
    },
    {
      key: "text",
      header: "TESTIMONIAL",
      render: (item) => (
        <p className="font-sans text-[12.5px] text-[#2D2A26] dark:text-[#EAE4DC] line-clamp-2 italic max-w-md">
          &ldquo;{item.text}&rdquo;
        </p>
      ),
    },
    {
      key: "rating",
      header: "RATING",
      render: (item) => (
        <div className="flex items-center gap-0.5 text-[#B8860B] dark:text-[#D4AF37]">
          {Array.from({ length: item.rating || 5 }).map((_, i) => (
            <Star key={i} size={11} fill="currentColor" />
          ))}
        </div>
      ),
    },
  ];

  return (
    <AdminLayout>
      <AdminPageHeader
        sectionNum="11. TESTIMONIALS"
        title="Testimonials & Recommendations"
        subtitle="Manage client reviews, colleague recommendations, and executive endorsements."
        actions={
          <Button variant="primary" onClick={handleOpenNew} icon={<Plus size={14} />}>
            ADD TESTIMONIAL
          </Button>
        }
      />

      <AdminTable
        columns={columns}
        data={testimonials}
        searchKeys={["name", "role", "company", "text"]}
        searchPlaceholder="Search testimonials by name, company..."
        onAddNew={handleOpenNew}
        addNewLabel="+ ADD TESTIMONIAL"
        keyExtractor={(item) => item.id}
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
              onClick={() => handleDelete(item.id)}
              icon={<Trash2 size={11} />}
            >
              DEL
            </Button>
          </div>
        )}
      />

      {editingItem && (
        <AdminModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          title={editingItem.id ? "Edit Testimonial" : "Add Testimonial"}
          subtitle="Configure person identity, company role, rating, and feedback text"
          badge="CLIENT ENDORSEMENT"
        >
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField label="Person Name" required>
                <TextInput
                  required
                  value={editingItem.name || ""}
                  onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                  placeholder="e.g. Alex Vance"
                />
              </FormField>

              <FormField label="Role / Title">
                <TextInput
                  value={editingItem.role || ""}
                  onChange={(e) => setEditingItem({ ...editingItem, role: e.target.value })}
                  placeholder="e.g. CTO / Engineering Lead"
                />
              </FormField>

              <FormField label="Company / Organization">
                <TextInput
                  value={editingItem.company || ""}
                  onChange={(e) => setEditingItem({ ...editingItem, company: e.target.value })}
                  placeholder="e.g. Nexus Labs Inc."
                />
              </FormField>

              <FormField label="Rating (1 to 5 Stars)">
                <SelectInput
                  value={editingItem.rating || 5}
                  onChange={(e) =>
                    setEditingItem({ ...editingItem, rating: Number(e.target.value) })
                  }
                  options={[
                    { label: "5 Stars (★★★★★)", value: 5 },
                    { label: "4 Stars (★★★★)", value: 4 },
                    { label: "3 Stars (★★★)", value: 3 },
                  ]}
                />
              </FormField>

              <div className="sm:col-span-2">
                <FormField label="Testimonial Quote / Recommendation" required>
                  <TextArea
                    required
                    rows={4}
                    value={editingItem.text || ""}
                    onChange={(e) => setEditingItem({ ...editingItem, text: e.target.value })}
                    placeholder="Write client testimonial text..."
                  />
                </FormField>
              </div>

              <div className="sm:col-span-2">
                <FormField label="LinkedIn / Profile URL">
                  <TextInput
                    value={editingItem.profileUrl || ""}
                    onChange={(e) =>
                      setEditingItem({ ...editingItem, profileUrl: e.target.value })
                    }
                    placeholder="https://linkedin.com/in/..."
                  />
                </FormField>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-4 border-t border-[#121212]/15 dark:border-[#383530]">
              <Button type="button" variant="secondary" onClick={() => setModalOpen(false)}>
                CANCEL
              </Button>
              <Button type="submit" variant="primary" loading={saving}>
                SAVE TESTIMONIAL
              </Button>
            </div>
          </form>
        </AdminModal>
      )}
    </AdminLayout>
  );
}
