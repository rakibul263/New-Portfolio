"use client";

import React, { useState, useEffect } from "react";
import { Plus, Edit, Trash2, Layers } from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminTable, Column } from "@/components/admin/AdminTable";
import { AdminModal } from "@/components/admin/AdminModal";
import { FormField, TextInput, TextArea, SelectInput, Button } from "@/components/admin/FormControls";
import { useToast } from "@/components/admin/AdminToast";
import { ServiceItem } from "@/types/cms";

export default function ServicesAdminPage() {
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [loading, setLoading] = useState(true);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Partial<ServiceItem> | null>(null);
  const [saving, setSaving] = useState(false);
  const { success, error } = useToast();

  const fetchServices = async () => {
    try {
      const res = await fetch("/api/admin/services");
      if (res.ok) {
        const data = await res.json();
        setServices(data.services || []);
      }
    } catch {
      error("Failed to load services / pillars.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleOpenNew = () => {
    setEditingItem({
      num: String(services.length + 1).padStart(2, "0"),
      code: "SRV",
      title: "",
      description: "",
      iconName: "Code",
      cardTilt: "rotate-0",
      tapeAngle: "rotate-1",
      sortOrder: services.length + 1,
      published: true,
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (item: ServiceItem) => {
    setEditingItem({ ...item });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem || !editingItem.title || !editingItem.description) {
      error("Title and description are required.");
      return;
    }

    setSaving(true);
    try {
      const isNew = !editingItem.id;
      const res = await fetch("/api/admin/services", {
        method: isNew ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(isNew ? editingItem : { item: editingItem }),
      });

      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || "Failed to save service pillar.");
      }

      setServices(data.services);
      success(isNew ? "Service pillar added." : "Service pillar updated.");
      setModalOpen(false);
      setEditingItem(null);
    } catch (err: any) {
      error(err.message || "Failed to save service pillar.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this service pillar?")) return;

    try {
      const res = await fetch(`/api/admin/services?id=${id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || "Failed to delete service.");
      }
      setServices(data.services);
      success("Service removed.");
    } catch (err: any) {
      error(err.message || "Failed to delete service.");
    }
  };

  const columns: Column<ServiceItem>[] = [
    {
      key: "title",
      header: "MEMO & PILLAR",
      sortable: true,
      render: (item) => (
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] font-bold text-[#6B655D] dark:text-[#9A9188]">MEMO_{item.num}</span>
            <span className="font-mono font-bold text-[13px] text-[#121212] dark:text-[#FAF8F5]">{item.title}</span>
            <span className="px-1.5 py-0.2 bg-[#F5F0EE] dark:bg-[#1C1C1F] border border-[#121212]/15 dark:border-[#383530] text-[9px] font-mono font-bold uppercase text-[#121212] dark:text-[#FAF8F5]">
              [{item.code}]
            </span>
          </div>
          <p className="font-sans text-[12px] text-[#554F47] dark:text-[#C5BEB4] line-clamp-1">{item.description}</p>
        </div>
      ),
    },
    {
      key: "sortOrder",
      header: "SORT ORDER",
      sortable: true,
      render: (item) => <span className="font-mono text-[11px] text-[#121212] dark:text-[#FAF8F5] font-bold">{item.sortOrder}</span>,
    },
  ];

  return (
    <AdminLayout>
      <AdminPageHeader
        sectionNum="12. SERVICES"
        title="Architecture Pillars & Core Services"
        subtitle="Manage the sticky memo architectural cards featured on the homepage (Develop, Integrate, Optimize, Deploy)."
        actions={
          <Button variant="primary" onClick={handleOpenNew} icon={<Plus size={14} />}>
            ADD SERVICE PILLAR
          </Button>
        }
      />

      <AdminTable
        columns={columns}
        data={services}
        searchKeys={["title", "code", "description"]}
        searchPlaceholder="Search pillars by title, code..."
        onAddNew={handleOpenNew}
        addNewLabel="+ ADD PILLAR"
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
          title={editingItem.id ? "Edit Service Pillar" : "Add Service Pillar"}
          subtitle="Configure memo number, title, description, and visual card tilts"
          badge="MEMO · ARCHITECTURE"
        >
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField label="Memo Number (e.g. 01, 02)">
                <TextInput
                  value={editingItem.num || "01"}
                  onChange={(e) => setEditingItem({ ...editingItem, num: e.target.value })}
                  placeholder="01"
                />
              </FormField>

              <FormField label="Memo Code (e.g. DEV, INT, OPT, DEP)">
                <TextInput
                  value={editingItem.code || "DEV"}
                  onChange={(e) => setEditingItem({ ...editingItem, code: e.target.value })}
                  placeholder="DEV"
                />
              </FormField>

              <div className="sm:col-span-2">
                <FormField label="Service Title" required>
                  <TextInput
                    required
                    value={editingItem.title || ""}
                    onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                    placeholder="e.g. DEVELOP or CLOUD ARCHITECTURE"
                  />
                </FormField>
              </div>

              <div className="sm:col-span-2">
                <FormField label="Description" required>
                  <TextArea
                    required
                    rows={2}
                    value={editingItem.description || ""}
                    onChange={(e) =>
                      setEditingItem({ ...editingItem, description: e.target.value })
                    }
                    placeholder="Building responsive and interactive web applications..."
                  />
                </FormField>
              </div>

              <FormField label="Tape Angle Style">
                <SelectInput
                  value={editingItem.tapeAngle || "rotate-1"}
                  onChange={(e) =>
                    setEditingItem({ ...editingItem, tapeAngle: e.target.value })
                  }
                  options={[
                    { label: "Rotate 1 deg", value: "rotate-1" },
                    { label: "Rotate -1 deg", value: "-rotate-1" },
                    { label: "Rotate 2 deg", value: "rotate-2" },
                    { label: "Rotate -2 deg", value: "-rotate-2" },
                    { label: "Straight (0 deg)", value: "rotate-0" },
                  ]}
                />
              </FormField>

              <FormField label="Card Tilt Angle">
                <SelectInput
                  value={editingItem.cardTilt || "rotate-0"}
                  onChange={(e) => setEditingItem({ ...editingItem, cardTilt: e.target.value })}
                  options={[
                    { label: "Straight", value: "rotate-0" },
                    { label: "Tilt Right (+0.9 deg)", value: "rotate-[0.9deg]" },
                    { label: "Tilt Left (-0.8 deg)", value: "-rotate-[0.8deg]" },
                  ]}
                />
              </FormField>
            </div>

            <div className="flex items-center justify-end gap-2 pt-4 border-t border-[#121212]/15 dark:border-[#383530]">
              <Button type="button" variant="secondary" onClick={() => setModalOpen(false)}>
                CANCEL
              </Button>
              <Button type="submit" variant="primary" loading={saving}>
                SAVE SERVICE PILLAR
              </Button>
            </div>
          </form>
        </AdminModal>
      )}
    </AdminLayout>
  );
}
