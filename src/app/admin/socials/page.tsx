"use client";

import React, { useState, useEffect } from "react";
import { Plus, Edit, Trash2, Share2, ExternalLink } from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminTable, Column } from "@/components/admin/AdminTable";
import { AdminModal } from "@/components/admin/AdminModal";
import { FormField, TextInput, SelectInput, SwitchToggle, Button } from "@/components/admin/FormControls";
import { useToast } from "@/components/admin/AdminToast";
import { SocialLinkItem } from "@/types/cms";

export default function SocialsAdminPage() {
  const [socials, setSocials] = useState<SocialLinkItem[]>([]);
  const [loading, setLoading] = useState(true);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingSocial, setEditingSocial] = useState<Partial<SocialLinkItem> | null>(null);
  const [saving, setSaving] = useState(false);
  const { success, error } = useToast();

  const fetchSocials = async () => {
    try {
      const res = await fetch("/api/admin/socials");
      if (res.ok) {
        const data = await res.json();
        setSocials(data.socials || []);
      }
    } catch {
      error("Failed to load social channels.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSocials();
  }, []);

  const handleOpenNew = () => {
    setEditingSocial({
      label: "",
      handle: "@",
      href: "https://",
      iconKey: "link",
      enabled: true,
      sortOrder: socials.length + 1,
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (item: SocialLinkItem) => {
    setEditingSocial({ ...item });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSocial || !editingSocial.label || !editingSocial.href) {
      error("Label and URL are required.");
      return;
    }

    setSaving(true);
    try {
      const isNew = !editingSocial.id;
      const res = await fetch("/api/admin/socials", {
        method: isNew ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(isNew ? editingSocial : { item: editingSocial }),
      });

      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || "Failed to save social channel.");
      }

      setSocials(data.socials);
      success(isNew ? "Channel added." : "Channel updated.");
      setModalOpen(false);
      setEditingSocial(null);
    } catch (err: any) {
      error(err.message || "Failed to save social channel.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this social link?")) return;

    try {
      const res = await fetch(`/api/admin/socials?id=${id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || "Failed to delete social link.");
      }
      setSocials(data.socials);
      success("Channel removed.");
    } catch (err: any) {
      error(err.message || "Failed to delete social link.");
    }
  };

  const columns: Column<SocialLinkItem>[] = [
    {
      key: "label",
      header: "CHANNEL & HANDLE",
      sortable: true,
      render: (item) => (
        <div className="space-y-0.5">
          <span className="font-mono font-bold text-[13px] text-[#121212] dark:text-[#FAF8F5] block">
            {item.label}
          </span>
          <span className="font-mono text-[11px] text-[#6B655D] dark:text-[#9A9188] block">{item.handle}</span>
        </div>
      ),
    },
    {
      key: "href",
      header: "DESTINATION URL",
      render: (item) => (
        <a
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#6B655D] dark:text-[#9A9188] hover:text-[#121212] dark:hover:text-[#FAF8F5] flex items-center gap-1 font-mono text-[11px]"
        >
          <span className="truncate max-w-xs">{item.href}</span>
          <ExternalLink size={11} className="shrink-0" />
        </a>
      ),
    },
    {
      key: "enabled",
      header: "STATUS",
      render: (item) => (
        <span
          className={`px-2 py-0.5 text-[9.5px] font-mono font-bold uppercase rounded-xs ${
            item.enabled
              ? "bg-[#16A34A]/10 text-[#16A34A] border border-[#16A34A]/30"
              : "bg-[#DC2626]/10 text-[#DC2626] border border-[#DC2626]/30"
          }`}
        >
          {item.enabled ? "ACTIVE" : "OFF"}
        </span>
      ),
    },
  ];

  return (
    <AdminLayout>
      <AdminPageHeader
        sectionNum="15. SOCIALS"
        title="Verified Social Channels & Links"
        subtitle="Manage external direct channels, handles, and profile links shown in footer and headers."
        actions={
          <Button variant="primary" onClick={handleOpenNew} icon={<Plus size={14} />}>
            ADD CHANNEL
          </Button>
        }
      />

      <AdminTable
        columns={columns}
        data={socials}
        searchKeys={["label", "handle", "href"]}
        searchPlaceholder="Search channels by name, handle, URL..."
        onAddNew={handleOpenNew}
        addNewLabel="+ ADD CHANNEL"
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

      {editingSocial && (
        <AdminModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          title={editingSocial.id ? "Edit Channel" : "Add Channel"}
          subtitle="Configure platform brand, username handle, and public URL"
          badge="DIRECT CHANNELS"
        >
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField label="Platform Name" required>
                <TextInput
                  required
                  value={editingSocial.label || ""}
                  onChange={(e) => setEditingSocial({ ...editingSocial, label: e.target.value })}
                  placeholder="e.g. GitHub, LinkedIn, Twitter/X"
                />
              </FormField>

              <FormField label="Handle / Identifier">
                <TextInput
                  value={editingSocial.handle || ""}
                  onChange={(e) =>
                    setEditingSocial({ ...editingSocial, handle: e.target.value })
                  }
                  placeholder="e.g. @rakibul263 or in/rakibul-shuvo"
                />
              </FormField>

              <div className="sm:col-span-2">
                <FormField label="Full Destination URL" required>
                  <TextInput
                    type="url"
                    required
                    value={editingSocial.href || ""}
                    onChange={(e) =>
                      setEditingSocial({ ...editingSocial, href: e.target.value })
                    }
                    placeholder="https://github.com/..."
                  />
                </FormField>
              </div>

              <FormField label="Icon Key">
                <SelectInput
                  value={editingSocial.iconKey || "link"}
                  onChange={(e) =>
                    setEditingSocial({ ...editingSocial, iconKey: e.target.value })
                  }
                  options={[
                    { label: "GitHub", value: "github" },
                    { label: "LinkedIn", value: "linkedin" },
                    { label: "Instagram", value: "instagram" },
                    { label: "Email Dispatch", value: "email" },
                    { label: "Twitter / X", value: "twitter" },
                    { label: "Discord", value: "discord" },
                    { label: "Generic Link", value: "link" },
                  ]}
                />
              </FormField>

              <FormField label="Sort Order">
                <TextInput
                  type="number"
                  value={editingSocial.sortOrder || 1}
                  onChange={(e) =>
                    setEditingSocial({
                      ...editingSocial,
                      sortOrder: Number(e.target.value),
                    })
                  }
                />
              </FormField>

              <div className="sm:col-span-2">
                <SwitchToggle
                  label="Enable Channel Visibility"
                  checked={editingSocial.enabled !== false}
                  onChange={(checked) =>
                    setEditingSocial({ ...editingSocial, enabled: checked })
                  }
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-4 border-t border-[#121212]/15 dark:border-[#383530]">
              <Button type="button" variant="secondary" onClick={() => setModalOpen(false)}>
                CANCEL
              </Button>
              <Button type="submit" variant="primary" loading={saving}>
                SAVE CHANNEL
              </Button>
            </div>
          </form>
        </AdminModal>
      )}
    </AdminLayout>
  );
}
