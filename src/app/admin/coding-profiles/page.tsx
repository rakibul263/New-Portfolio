"use client";

import React, { useState, useEffect } from "react";
import { Plus, Edit, Trash2, Terminal, ExternalLink } from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminTable, Column } from "@/components/admin/AdminTable";
import { AdminModal } from "@/components/admin/AdminModal";
import { ConfirmModal } from "@/components/admin/ConfirmModal";
import { FormField, TextInput, SelectInput, Button } from "@/components/admin/FormControls";
import { useToast } from "@/components/admin/AdminToast";
import { CodingProfileItem } from "@/types/cms";

export default function CodingProfilesAdminPage() {
  const [profiles, setProfiles] = useState<CodingProfileItem[]>([]);
  const [loading, setLoading] = useState(true);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingProfile, setEditingProfile] = useState<Partial<CodingProfileItem> | null>(null);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const { success, error } = useToast();

  const fetchProfiles = async () => {
    try {
      const res = await fetch("/api/admin/coding-profiles");
      if (res.ok) {
        const data = await res.json();
        setProfiles(data.codingProfiles || []);
      }
    } catch {
      error("Failed to load coding profiles.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfiles();
  }, []);

  const handleOpenNew = () => {
    setEditingProfile({
      platform: "Codeforces",
      handle: "",
      solved: 100,
      rating: "Active",
      rank: "Newbie",
      contests: 0,
      url: "https://codeforces.com/profile/",
      iconType: "codeforces",
      sortOrder: profiles.length + 1,
      published: true,
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (profile: CodingProfileItem) => {
    setEditingProfile({ ...profile });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProfile || !editingProfile.platform || !editingProfile.handle) {
      error("Platform and handle are required.");
      return;
    }

    setSaving(true);
    try {
      const isNew = !editingProfile.id;
      const res = await fetch("/api/admin/coding-profiles", {
        method: isNew ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(isNew ? editingProfile : { item: editingProfile }),
      });

      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || "Failed to save profile.");
      }

      setProfiles(data.codingProfiles);
      success(isNew ? "Coding profile added." : "Coding profile updated.");
      setModalOpen(false);
      setEditingProfile(null);
    } catch (err: any) {
      error(err.message || "Failed to save profile.");
    } finally {
      setSaving(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTargetId) return;

    try {
      const res = await fetch(`/api/admin/coding-profiles?id=${deleteTargetId}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || "Failed to delete profile.");
      }
      setProfiles(data.codingProfiles);
      success("Coding profile removed.");
    } catch (err: any) {
      error(err.message || "Failed to delete profile.");
    } finally {
      setDeleteTargetId(null);
    }
  };

  const totalSolved = profiles.reduce((acc, curr) => acc + (curr.solved || 0), 0);

  const columns: Column<CodingProfileItem>[] = [
    {
      key: "platform",
      header: "PLATFORM & HANDLE",
      sortable: true,
      render: (item) => (
        <div className="space-y-0.5">
          <span className="font-mono font-bold text-[13px] text-[#121212] dark:text-[#FAF8F5] block">
            {item.platform}
          </span>
          <span className="font-mono text-[11px] text-[#6B655D] dark:text-[#9A9188] block">
            @{item.handle}
          </span>
        </div>
      ),
    },
    {
      key: "solved",
      header: "PROBLEMS SOLVED",
      sortable: true,
      render: (item) => (
        <span className="font-serif font-bold text-[15px] text-[#121212] dark:text-[#FAF8F5]">
          {item.solved} <span className="font-mono text-[10px] text-green-700 dark:text-green-400 font-bold uppercase">SOLVED</span>
        </span>
      ),
    },
    {
      key: "rank",
      header: "RANK / RATING",
      render: (item) => (
        <div className="space-y-0.5">
          <span className="px-2 py-0.5 bg-[#F5F0EE] dark:bg-[#1C1C1F] border border-[#121212]/20 dark:border-[#383530] font-mono text-[10px] font-bold text-[#121212] dark:text-[#FAF8F5] rounded-xs inline-block">
            {item.rank}
          </span>
          <span className="font-mono text-[10.5px] text-[#6B655D] dark:text-[#9A9188] block">{item.rating}</span>
        </div>
      ),
    },
    {
      key: "url",
      header: "PROFILE URL",
      render: (item) => (
        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#6B655D] dark:text-[#9A9188] hover:text-[#121212] dark:hover:text-[#FAF8F5] flex items-center gap-1 font-mono text-[11px]"
        >
          <span className="truncate max-w-[140px]">{item.url}</span>
          <ExternalLink size={11} className="shrink-0" />
        </a>
      ),
    },
  ];

  return (
    <AdminLayout>
      <AdminPageHeader
        sectionNum="10. PROBLEM SOLVING"
        title="Competitive Programming & Algorithmic Telemetry"
        subtitle={`Manage online judge profiles across Codeforces, CodeChef, LeetCode, and VJudge. Total: ${totalSolved}+ Solved.`}
        actions={
          <Button variant="primary" onClick={handleOpenNew} icon={<Plus size={14} />}>
            ADD PLATFORM
          </Button>
        }
      />

      <AdminTable
        columns={columns}
        data={profiles}
        searchKeys={["platform", "handle", "rank", "rating"]}
        searchPlaceholder="Search profiles by platform, username..."
        onAddNew={handleOpenNew}
        addNewLabel="+ ADD PLATFORM"
        keyExtractor={(item) => item.id}
        exportFilename="competitive-coding-profiles"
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

      {editingProfile && (
        <AdminModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          title={editingProfile.id ? "Edit Coding Profile" : "Add Coding Profile"}
          subtitle="Configure platform stats, username handle, rating, and online judge link"
          badge="ALGORITHMIC TELEMETRY"
        >
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField label="Platform Name" required>
                <TextInput
                  required
                  value={editingProfile.platform || ""}
                  onChange={(e) =>
                    setEditingProfile({ ...editingProfile, platform: e.target.value })
                  }
                  placeholder="e.g. Codeforces, LeetCode, CodeChef, VJudge"
                />
              </FormField>

              <FormField label="Handle / Username" required>
                <TextInput
                  required
                  value={editingProfile.handle || ""}
                  onChange={(e) =>
                    setEditingProfile({ ...editingProfile, handle: e.target.value })
                  }
                  placeholder="e.g. EmptyStack or inert_argon"
                />
              </FormField>

              <FormField label="Problems Solved Count">
                <TextInput
                  type="number"
                  min={0}
                  value={editingProfile.solved || 0}
                  onChange={(e) =>
                    setEditingProfile({ ...editingProfile, solved: Number(e.target.value) })
                  }
                />
              </FormField>

              <FormField label="Rank / Badge (e.g. 1★, Specialist, Newbie)">
                <TextInput
                  value={editingProfile.rank || ""}
                  onChange={(e) =>
                    setEditingProfile({ ...editingProfile, rank: e.target.value })
                  }
                  placeholder="e.g. Newbie or 1★"
                />
              </FormField>

              <FormField label="Rating Detail String">
                <TextInput
                  value={editingProfile.rating || ""}
                  onChange={(e) =>
                    setEditingProfile({ ...editingProfile, rating: e.target.value })
                  }
                  placeholder="e.g. 931 (max: 931) or DSA Arena"
                />
              </FormField>

              <FormField label="Contests Count">
                <TextInput
                  type="number"
                  min={0}
                  value={editingProfile.contests || 0}
                  onChange={(e) =>
                    setEditingProfile({ ...editingProfile, contests: Number(e.target.value) })
                  }
                />
              </FormField>

              <div className="sm:col-span-2">
                <FormField label="Public Profile URL" required>
                  <TextInput
                    type="url"
                    required
                    value={editingProfile.url || ""}
                    onChange={(e) =>
                      setEditingProfile({ ...editingProfile, url: e.target.value })
                    }
                    placeholder="https://codeforces.com/profile/..."
                  />
                </FormField>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-4 border-t border-[#121212]/15">
              <Button type="button" variant="secondary" onClick={() => setModalOpen(false)}>
                CANCEL
              </Button>
              <Button type="submit" variant="primary" loading={saving}>
                SAVE PROFILE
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
        title="Delete Coding Profile"
        message="Are you sure you want to remove this judge profile from your problem solving showcase?"
      />
    </AdminLayout>
  );
}
