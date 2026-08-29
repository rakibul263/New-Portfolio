"use client";

import React, { useState, useEffect } from "react";
import { Plus, Edit, Trash2, FileText, ExternalLink, Sparkles } from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminTable, Column } from "@/components/admin/AdminTable";
import { AdminModal } from "@/components/admin/AdminModal";
import { FormField, TextInput, TextArea, SelectInput, SwitchToggle, TagsInput, Button } from "@/components/admin/FormControls";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import { useToast } from "@/components/admin/AdminToast";
import { BlogPostItem } from "@/types/cms";

export default function BlogsAdminPage() {
  const [blogs, setBlogs] = useState<BlogPostItem[]>([]);
  const [loading, setLoading] = useState(true);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState<Partial<BlogPostItem> | null>(null);
  const [saving, setSaving] = useState(false);
  const { success, error } = useToast();

  const fetchBlogs = async () => {
    try {
      const res = await fetch("/api/admin/blogs");
      if (res.ok) {
        const data = await res.json();
        setBlogs(data.blogs || []);
      }
    } catch {
      error("Failed to load blog articles.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const handleOpenNew = () => {
    setEditingBlog({
      title: "",
      slug: "",
      coverImage: "",
      excerpt: "",
      content: "",
      tags: ["Engineering", "TypeScript"],
      category: "Architecture",
      author: "Rakibul Hasan",
      publishedAt: new Date().toISOString(),
      published: true,
      featured: false,
      seoTitle: "",
      seoDescription: "",
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (blog: BlogPostItem) => {
    setEditingBlog({ ...blog });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBlog || !editingBlog.title || !editingBlog.content) {
      error("Title and content are required.");
      return;
    }

    setSaving(true);
    try {
      const isNew = !editingBlog.id;
      const res = await fetch("/api/admin/blogs", {
        method: isNew ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(isNew ? editingBlog : { item: editingBlog }),
      });

      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || "Failed to save blog post.");
      }

      setBlogs(data.blogs);
      success(isNew ? "Blog article created." : "Blog article updated.");
      setModalOpen(false);
      setEditingBlog(null);
    } catch (err: any) {
      error(err.message || "Failed to save blog post.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this article?")) return;

    try {
      const res = await fetch(`/api/admin/blogs?id=${id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || "Failed to delete article.");
      }
      setBlogs(data.blogs);
      success("Article deleted.");
    } catch (err: any) {
      error(err.message || "Failed to delete article.");
    }
  };

  const columns: Column<BlogPostItem>[] = [
    {
      key: "title",
      header: "ARTICLE TITLE",
      sortable: true,
      render: (item) => (
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <span className="font-serif font-bold text-[14px] text-[#121212] dark:text-[#FAF8F5]">{item.title}</span>
            {item.featured && (
              <span className="text-[8.5px] font-mono font-bold px-1.5 py-0.2 bg-[#B8860B]/10 dark:bg-[#D4AF37]/15 text-[#B8860B] dark:text-[#D4AF37] border border-[#B8860B]/30 dark:border-[#D4AF37]/40 rounded-xs">
                FEATURED
              </span>
            )}
          </div>
          <span className="font-mono text-[10.5px] text-[#6B655D] dark:text-[#9A9188] block truncate max-w-sm">
            {item.excerpt || item.content.slice(0, 100)}
          </span>
        </div>
      ),
    },
    {
      key: "category",
      header: "CATEGORY",
      render: (item) => (
        <span className="px-2 py-0.5 bg-[#F5F0EE] dark:bg-[#1C1C1F] border border-[#121212]/15 dark:border-[#383530] text-[10px] font-mono font-bold uppercase text-[#121212] dark:text-[#FAF8F5] rounded-xs">
          {item.category}
        </span>
      ),
    },
    {
      key: "published",
      header: "STATUS",
      render: (item) => (
        <span
          className={`px-2 py-0.5 text-[9.5px] font-mono font-bold uppercase rounded-xs ${
            item.published
              ? "bg-[#16A34A]/10 text-[#16A34A] dark:text-[#4ADE80] border border-[#16A34A]/30"
              : "bg-[#6B655D]/10 text-[#6B655D] dark:text-[#9A9188] border border-[#6B655D]/30"
          }`}
        >
          {item.published ? "PUBLISHED" : "DRAFT"}
        </span>
      ),
    },
  ];

  return (
    <AdminLayout>
      <AdminPageHeader
        sectionNum="13. ARTICLES"
        title="Technical Writing & Blog Articles"
        subtitle="Publish engineering writeups, system design case studies, and architecture insights."
        actions={
          <Button variant="primary" onClick={handleOpenNew} icon={<Plus size={14} />}>
            WRITE ARTICLE
          </Button>
        }
      />

      <AdminTable
        columns={columns}
        data={blogs}
        searchKeys={["title", "excerpt", "category", "tags"]}
        searchPlaceholder="Search articles by title, tags..."
        onAddNew={handleOpenNew}
        addNewLabel="+ NEW ARTICLE"
        keyExtractor={(item) => item.id}
        emptyMessage="No articles published yet. Click '+ NEW ARTICLE' to create one."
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

      {editingBlog && (
        <AdminModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          title={editingBlog.id ? "Edit Article" : "Create Article"}
          subtitle="Compose markdown content, metadata, cover graphics, and SEO tags"
          badge="EDITORIAL CMS"
          maxWidth="3xl"
        >
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <FormField label="Article Title" required>
                  <TextInput
                    required
                    value={editingBlog.title || ""}
                    onChange={(e) => setEditingBlog({ ...editingBlog, title: e.target.value })}
                    placeholder="e.g. Architecting Distributed Event-Driven Microservices in Node.js"
                  />
                </FormField>
              </div>

              <FormField label="Slug (URL Path)">
                <TextInput
                  value={editingBlog.slug || ""}
                  onChange={(e) => setEditingBlog({ ...editingBlog, slug: e.target.value })}
                  placeholder="e.g. distributed-event-driven-microservices"
                />
              </FormField>

              <FormField label="Category">
                <TextInput
                  value={editingBlog.category || "Engineering"}
                  onChange={(e) =>
                    setEditingBlog({ ...editingBlog, category: e.target.value })
                  }
                  placeholder="e.g. Architecture, Web, AI"
                />
              </FormField>

              <div className="sm:col-span-2">
                <FormField label="Summary Excerpt">
                  <TextArea
                    rows={2}
                    value={editingBlog.excerpt || ""}
                    onChange={(e) =>
                      setEditingBlog({ ...editingBlog, excerpt: e.target.value })
                    }
                    placeholder="Short 2-line summary..."
                  />
                </FormField>
              </div>

              <div className="sm:col-span-2">
                <FormField label="Article Content (Markdown / Text)" required>
                  <TextArea
                    required
                    rows={8}
                    value={editingBlog.content || ""}
                    onChange={(e) =>
                      setEditingBlog({ ...editingBlog, content: e.target.value })
                    }
                    placeholder="Write article content in Markdown format..."
                    className="font-mono text-[12px]"
                  />
                </FormField>
              </div>

              <div className="sm:col-span-2">
                <FormField label="Tags">
                  <TagsInput
                    tags={editingBlog.tags || []}
                    onChange={(tags) => setEditingBlog({ ...editingBlog, tags })}
                    placeholder="Add tag and press Enter..."
                  />
                </FormField>
              </div>

              <div className="sm:col-span-2">
                <ImageUploadField
                  label="Cover Image"
                  value={editingBlog.coverImage || ""}
                  onChange={(url) => setEditingBlog({ ...editingBlog, coverImage: url })}
                  aspectRatio="landscape"
                />
              </div>
            </div>

            <div className="pt-2 border-t border-[#121212]/15 dark:border-[#383530] grid grid-cols-1 sm:grid-cols-2 gap-4">
              <SwitchToggle
                label="Featured Article"
                checked={!!editingBlog.featured}
                onChange={(checked) => setEditingBlog({ ...editingBlog, featured: checked })}
              />

              <SwitchToggle
                label="Published & Live"
                checked={editingBlog.published !== false}
                onChange={(checked) => setEditingBlog({ ...editingBlog, published: checked })}
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-4 border-t border-[#121212]/15 dark:border-[#383530]">
              <Button type="button" variant="secondary" onClick={() => setModalOpen(false)}>
                CANCEL
              </Button>
              <Button type="submit" variant="primary" loading={saving}>
                SAVE ARTICLE
              </Button>
            </div>
          </form>
        </AdminModal>
      )}
    </AdminLayout>
  );
}
