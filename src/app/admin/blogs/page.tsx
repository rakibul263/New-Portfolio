"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Plus,
  Edit,
  Trash2,
  FileText,
  ExternalLink,
  Sparkles,
  Copy,
  Eye,
  Columns2,
  Maximize2,
  Code2,
  Heading1,
  Heading2,
  Heading3,
  Bold,
  Italic,
  List,
  ListOrdered,
  Quote,
  Table as TableIcon,
  Minus,
  Link as LinkIcon,
  Image as ImageIcon,
  Check,
  AlertCircle,
  Clock,
  Wand2,
  Lock,
  Unlock,
} from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminTable, Column } from "@/components/admin/AdminTable";
import { AdminModal } from "@/components/admin/AdminModal";
import {
  FormField,
  TextInput,
  TextArea,
  SelectInput,
  SwitchToggle,
  TagsInput,
  Button,
} from "@/components/admin/FormControls";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import { useToast } from "@/components/admin/AdminToast";
import { MarkdownRenderer } from "@/components/blog/MarkdownRenderer";
import { BlogPostItem } from "@/types/cms";

export default function BlogsAdminPage() {
  const [blogs, setBlogs] = useState<BlogPostItem[]>([]);
  const [loading, setLoading] = useState(true);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState<Partial<BlogPostItem> | null>(null);
  const [saving, setSaving] = useState(false);
  const [autoSlugLocked, setAutoSlugLocked] = useState(true);
  const [editorViewMode, setEditorViewMode] = useState<"split" | "editor" | "preview">("split");

  const textareaRef = useRef<HTMLTextAreaElement>(null);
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

  const generateSlug = (text: string) => {
    return text
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-");
  };

  const handleOpenNew = () => {
    setEditingBlog({
      title: "",
      slug: "",
      coverImage: "",
      excerpt: "",
      content: `### Introduction\n\nWrite your technical insights here...\n\n> [!NOTE]\n> Key architectural takeaway or summary point.\n\n### Implementation Details\n\n\`\`\`typescript\n// Write code snippet here\nconst server = createServer();\n\`\`\`\n\n### Conclusion\n\nWrap up your key thoughts.`,
      tags: ["Engineering", "TypeScript", "Architecture"],
      category: "Architecture",
      author: "MD. Rakibul Hasan",
      publishedAt: new Date().toISOString(),
      published: true,
      featured: false,
      seoTitle: "",
      seoDescription: "",
    });
    setAutoSlugLocked(true);
    setEditorViewMode("split");
    setModalOpen(true);
  };

  const handleOpenEdit = (blog: BlogPostItem) => {
    setEditingBlog({ ...blog });
    setAutoSlugLocked(false);
    setEditorViewMode("split");
    setModalOpen(true);
  };

  const handleClone = (blog: BlogPostItem) => {
    const cloned: Partial<BlogPostItem> = {
      ...blog,
      id: undefined,
      title: `${blog.title} (Copy)`,
      slug: `${blog.slug}-copy-${Date.now().toString().slice(-4)}`,
      published: false,
      featured: false,
      publishedAt: new Date().toISOString(),
    };
    setEditingBlog(cloned);
    setAutoSlugLocked(false);
    setEditorViewMode("split");
    setModalOpen(true);
    success("Article cloned as draft template.");
  };

  // Title change with auto-slug sync
  const handleTitleChange = (newTitle: string) => {
    if (!editingBlog) return;
    const updated: Partial<BlogPostItem> = { ...editingBlog, title: newTitle };
    if (autoSlugLocked) {
      updated.slug = generateSlug(newTitle);
      if (!editingBlog.seoTitle || editingBlog.seoTitle === editingBlog.title) {
        updated.seoTitle = newTitle;
      }
    }
    setEditingBlog(updated);
  };

  // Auto-Format / Beautify helper
  const handleAutoBeautify = () => {
    if (!editingBlog || !editingBlog.content) return;
    let text = editingBlog.content;

    // 1. Normalize line breaks
    text = text.replace(/\r\n/g, "\n");

    // 2. Fix heading spacing (#Title -> # Title)
    text = text.replace(/^(#{1,6})([^\s#])/gm, "$1 $2");

    // 3. Normalize multiple blank lines to double blank lines
    text = text.replace(/\n{3,}/g, "\n\n");

    // 4. Clean trailing spaces on lines
    text = text
      .split("\n")
      .map((line) => line.trimEnd())
      .join("\n");

    // 5. Ensure proper spacing around headings and code blocks
    text = text.replace(/([^\n])\n(#{1,6}\s+)/g, "$1\n\n$2");
    text = text.replace(/([^\n])\n(```[a-z0-9_-]*\n)/gi, "$1\n\n$2");

    setEditingBlog({ ...editingBlog, content: text.trim() });
    success("Markdown formatting auto-cleaned and beautified.");
  };

  // Insert markdown syntax helper
  const insertMarkdown = (before: string, after: string = "", placeholder: string = "") => {
    if (!textareaRef.current || !editingBlog) return;
    const el = textareaRef.current;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const val = el.value;

    const selectedText = val.substring(start, end) || placeholder;
    const replacement = `${before}${selectedText}${after}`;

    const newContent = val.substring(0, start) + replacement + val.substring(end);
    setEditingBlog({ ...editingBlog, content: newContent });

    setTimeout(() => {
      el.focus();
      const newCursorPos = start + before.length + selectedText.length;
      el.setSelectionRange(newCursorPos, newCursorPos);
    }, 50);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBlog || !editingBlog.title || !editingBlog.content) {
      error("Article title and content are required.");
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
    if (!confirm("Are you sure you want to delete this article? This action cannot be undone.")) return;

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

  // Word count & read time calculations
  const currentWords = editingBlog?.content
    ? editingBlog.content.split(/\s+/).filter(Boolean).length
    : 0;
  const currentReadTime = Math.max(1, Math.ceil(currentWords / 200));

  const columns: Column<BlogPostItem>[] = [
    {
      key: "title",
      header: "ARTICLE / SUMMARY",
      sortable: true,
      render: (item) => (
        <div className="flex items-start gap-3">
          {item.coverImage ? (
            <div className="relative w-14 h-10 border border-[#121212]/20 dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#141416] shrink-0 rounded-xs overflow-hidden">
              <Image
                src={item.coverImage}
                alt={item.title}
                fill
                className="object-cover"
                unoptimized
              />
            </div>
          ) : (
            <div className="w-14 h-10 border border-[#121212]/20 dark:border-[#383530] bg-[#F5F0EE] dark:bg-[#141416] flex items-center justify-center shrink-0 rounded-xs">
              <FileText size={16} className="text-[#8B5A2B] dark:text-[#D4AF37]" />
            </div>
          )}

          <div className="space-y-0.5 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-serif font-bold text-[13.5px] text-[#121212] dark:text-[#FAF8F5]">
                {item.title}
              </span>
              {item.featured && (
                <span className="text-[8.5px] font-mono font-bold px-1.5 py-0.2 bg-[#B8860B]/10 dark:bg-[#D4AF37]/15 text-[#B8860B] dark:text-[#D4AF37] border border-[#B8860B]/30 dark:border-[#D4AF37]/40 rounded-xs">
                  FEATURED
                </span>
              )}
            </div>
            <span className="font-mono text-[10.5px] text-[#6B655D] dark:text-[#9A9188] block truncate max-w-md">
              /{item.slug}
            </span>
          </div>
        </div>
      ),
    },
    {
      key: "category",
      header: "CATEGORY",
      render: (item) => (
        <span className="px-2 py-0.5 bg-[#F5F0EE] dark:bg-[#1C1C1F] border border-[#121212]/15 dark:border-[#383530] text-[10px] font-mono font-bold uppercase text-[#121212] dark:text-[#FAF8F5] rounded-xs">
          {item.category || "ENGINEERING"}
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
        subtitle="Write, edit, and publish high-performance engineering writeups, system design case studies, and architecture insights."
        actions={
          <Button variant="primary" onClick={handleOpenNew} icon={<Plus size={14} />}>
            WRITE ARTICLE
          </Button>
        }
      />

      <AdminTable
        columns={columns}
        data={blogs}
        searchKeys={["title", "excerpt", "category", "tags", "slug"]}
        searchPlaceholder="Search articles by title, slug, tags..."
        onAddNew={handleOpenNew}
        addNewLabel="+ NEW ARTICLE"
        keyExtractor={(item) => item.id}
        emptyMessage="No articles published yet. Click '+ NEW ARTICLE' to create one."
        actions={(item) => (
          <div className="flex items-center gap-1.5 flex-wrap">
            <Link
              href={`/blogs/${item.slug || item.id}`}
              target="_blank"
              className="px-2 py-1 bg-[#FAF8F5] dark:bg-[#18181A] border border-[#121212]/20 dark:border-[#383530] text-[#121212] dark:text-[#FAF8F5] hover:bg-[#121212] hover:text-white dark:hover:bg-[#FAF8F5] dark:hover:text-black font-mono text-[10px] font-bold uppercase rounded-xs transition-colors flex items-center gap-1"
              title="View article live"
            >
              <ExternalLink size={10} />
              <span>VIEW</span>
            </Link>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => handleOpenEdit(item)}
              icon={<Edit size={11} />}
            >
              EDIT
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleClone(item)}
              icon={<Copy size={11} />}
              title="Duplicate as template"
            >
              CLONE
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
          title={editingBlog.id ? "Editorial Studio: Edit Article" : "Editorial Studio: Write New Article"}
          subtitle="Real-time markdown workspace with live split-preview, auto-formatting, and SEO controls"
          badge="PRO EDITORIAL CMS"
          maxWidth="6xl"
        >
          <form onSubmit={handleSave} className="space-y-5">
            {/* Top Metadata Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
              {/* Title */}
              <div className="sm:col-span-8">
                <FormField label="Article Title" required>
                  <TextInput
                    required
                    value={editingBlog.title || ""}
                    onChange={(e) => handleTitleChange(e.target.value)}
                    placeholder="e.g. Architecting Resilient Distributed Systems in Node.js & PostgreSQL"
                    className="font-serif text-[15px] font-bold"
                  />
                </FormField>
              </div>

              {/* Category */}
              <div className="sm:col-span-4">
                <FormField label="Category">
                  <TextInput
                    value={editingBlog.category || "Architecture"}
                    onChange={(e) =>
                      setEditingBlog({ ...editingBlog, category: e.target.value })
                    }
                    placeholder="e.g. Architecture, Frontend, Database, AI"
                  />
                </FormField>
              </div>

              {/* Slug URL */}
              <div className="sm:col-span-8">
                <FormField
                  label="URL Slug (Path)"
                  helperText={`Public URL: /blogs/${editingBlog.slug || "your-slug"}`}
                >
                  <div className="flex items-center gap-2">
                    <TextInput
                      value={editingBlog.slug || ""}
                      onChange={(e) =>
                        setEditingBlog({ ...editingBlog, slug: e.target.value })
                      }
                      placeholder="e.g. distributed-systems-nodejs"
                      disabled={autoSlugLocked}
                      className="font-mono text-[12px]"
                    />
                    <button
                      type="button"
                      onClick={() => setAutoSlugLocked(!autoSlugLocked)}
                      className="px-2.5 py-2 border border-[#121212]/30 dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] text-[#121212] dark:text-[#FAF8F5] font-mono text-[10.5px] font-bold uppercase rounded-xs hover:bg-[#EAE4D9] dark:hover:bg-[#252528] cursor-pointer flex items-center gap-1 shrink-0"
                      title={autoSlugLocked ? "Unlock to manually customize slug" : "Lock slug to auto-generate from title"}
                    >
                      {autoSlugLocked ? (
                        <>
                          <Lock size={12} className="text-[#8B5A2B] dark:text-[#D4AF37]" />
                          <span>AUTO</span>
                        </>
                      ) : (
                        <>
                          <Unlock size={12} className="text-green-500" />
                          <span>CUSTOM</span>
                        </>
                      )}
                    </button>
                  </div>
                </FormField>
              </div>

              {/* Author */}
              <div className="sm:col-span-4">
                <FormField label="Author Name">
                  <TextInput
                    value={editingBlog.author || "MD. Rakibul Hasan"}
                    onChange={(e) =>
                      setEditingBlog({ ...editingBlog, author: e.target.value })
                    }
                    placeholder="Author name..."
                  />
                </FormField>
              </div>

              {/* Excerpt */}
              <div className="sm:col-span-12">
                <FormField
                  label="Article Excerpt (Lead Summary)"
                  helperText="Short 2-3 sentence overview displayed on article cards and search results."
                >
                  <TextArea
                    rows={2}
                    value={editingBlog.excerpt || ""}
                    onChange={(e) =>
                      setEditingBlog({ ...editingBlog, excerpt: e.target.value })
                    }
                    placeholder="Concise, compelling summary of this article..."
                  />
                </FormField>
              </div>
            </div>

            {/* ── MARKDOWN EDITORIAL WORKSPACE ─────────────────── */}
            <div className="space-y-2 pt-2 border-t border-[#121212]/15 dark:border-[#383530]">
              {/* Workspace Header Toolbar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-2 bg-[#FAF8F5] dark:bg-[#18181A] border border-[#121212]/20 dark:border-[#383530] rounded-xs">
                {/* Left: Quick Formatting Buttons */}
                <div className="flex items-center gap-1 flex-wrap">
                  <span className="font-mono text-[10px] font-bold text-[#6B655D] dark:text-[#9A9188] uppercase mr-1">
                    TOOLS:
                  </span>
                  <button
                    type="button"
                    onClick={() => insertMarkdown("## ", "\n", "Heading Title")}
                    className="px-2 py-1 bg-[#F5F0EE] dark:bg-[#141416] border border-[#121212]/15 dark:border-[#383530] hover:bg-[#121212] hover:text-white dark:hover:bg-[#FAF8F5] dark:hover:text-black font-mono text-[11px] font-bold rounded-xs transition-colors"
                    title="Heading 2 (## Title)"
                  >
                    H2
                  </button>
                  <button
                    type="button"
                    onClick={() => insertMarkdown("### ", "\n", "Subheading Title")}
                    className="px-2 py-1 bg-[#F5F0EE] dark:bg-[#141416] border border-[#121212]/15 dark:border-[#383530] hover:bg-[#121212] hover:text-white dark:hover:bg-[#FAF8F5] dark:hover:text-black font-mono text-[11px] font-bold rounded-xs transition-colors"
                    title="Heading 3 (### Title)"
                  >
                    H3
                  </button>
                  <button
                    type="button"
                    onClick={() => insertMarkdown("**", "**", "bold text")}
                    className="p-1.5 bg-[#F5F0EE] dark:bg-[#141416] border border-[#121212]/15 dark:border-[#383530] hover:bg-[#121212] hover:text-white dark:hover:bg-[#FAF8F5] dark:hover:text-black rounded-xs transition-colors"
                    title="Bold (**text**)"
                  >
                    <Bold size={12} />
                  </button>
                  <button
                    type="button"
                    onClick={() => insertMarkdown("*", "*", "italic text")}
                    className="p-1.5 bg-[#F5F0EE] dark:bg-[#141416] border border-[#121212]/15 dark:border-[#383530] hover:bg-[#121212] hover:text-white dark:hover:bg-[#FAF8F5] dark:hover:text-black rounded-xs transition-colors"
                    title="Italic (*text*)"
                  >
                    <Italic size={12} />
                  </button>
                  <button
                    type="button"
                    onClick={() => insertMarkdown("`", "`", "inlineCode")}
                    className="px-2 py-1 bg-[#F5F0EE] dark:bg-[#141416] border border-[#121212]/15 dark:border-[#383530] hover:bg-[#121212] hover:text-white dark:hover:bg-[#FAF8F5] dark:hover:text-black font-mono text-[11px] font-bold rounded-xs transition-colors"
                    title="Inline Code (`code`)"
                  >
                    {"`code`"}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      insertMarkdown("```typescript\n", "\n```", "// Write TypeScript code here\n")
                    }
                    className="p-1.5 bg-[#F5F0EE] dark:bg-[#141416] border border-[#121212]/15 dark:border-[#383530] hover:bg-[#121212] hover:text-white dark:hover:bg-[#FAF8F5] dark:hover:text-black rounded-xs transition-colors"
                    title="Code Block (```ts...```)"
                  >
                    <Code2 size={12} />
                  </button>
                  <button
                    type="button"
                    onClick={() => insertMarkdown("> [!NOTE]\n> ", "\n", "Important note here")}
                    className="px-2 py-1 bg-[#F5F0EE] dark:bg-[#141416] border border-[#121212]/15 dark:border-[#383530] hover:bg-blue-600 hover:text-white font-mono text-[10px] font-bold rounded-xs transition-colors"
                    title="GitHub Note Box (> [!NOTE])"
                  >
                    NOTE
                  </button>
                  <button
                    type="button"
                    onClick={() => insertMarkdown("> [!TIP]\n> ", "\n", "Pro tip here")}
                    className="px-2 py-1 bg-[#F5F0EE] dark:bg-[#141416] border border-[#121212]/15 dark:border-[#383530] hover:bg-emerald-600 hover:text-white font-mono text-[10px] font-bold rounded-xs transition-colors"
                    title="GitHub Tip Box (> [!TIP])"
                  >
                    TIP
                  </button>
                  <button
                    type="button"
                    onClick={() => insertMarkdown("> [!WARNING]\n> ", "\n", "Warning alert here")}
                    className="px-2 py-1 bg-[#F5F0EE] dark:bg-[#141416] border border-[#121212]/15 dark:border-[#383530] hover:bg-amber-600 hover:text-white font-mono text-[10px] font-bold rounded-xs transition-colors"
                    title="GitHub Warning Box (> [!WARNING])"
                  >
                    WARN
                  </button>
                  <button
                    type="button"
                    onClick={() => insertMarkdown("- ", "\n", "Bullet item")}
                    className="p-1.5 bg-[#F5F0EE] dark:bg-[#141416] border border-[#121212]/15 dark:border-[#383530] hover:bg-[#121212] hover:text-white dark:hover:bg-[#FAF8F5] dark:hover:text-black rounded-xs transition-colors"
                    title="Bullet List (- item)"
                  >
                    <List size={12} />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      insertMarkdown(
                        "\n| Feature | Status | Impact |\n| :--- | :--- | :--- |\n| Metric A | Enabled | High |\n",
                        "\n",
                        ""
                      )
                    }
                    className="p-1.5 bg-[#F5F0EE] dark:bg-[#141416] border border-[#121212]/15 dark:border-[#383530] hover:bg-[#121212] hover:text-white dark:hover:bg-[#FAF8F5] dark:hover:text-black rounded-xs transition-colors"
                    title="Insert Markdown Table"
                  >
                    <TableIcon size={12} />
                  </button>
                  <button
                    type="button"
                    onClick={() => insertMarkdown("[", "](https://example.com)", "Link Title")}
                    className="p-1.5 bg-[#F5F0EE] dark:bg-[#141416] border border-[#121212]/15 dark:border-[#383530] hover:bg-[#121212] hover:text-white dark:hover:bg-[#FAF8F5] dark:hover:text-black rounded-xs transition-colors"
                    title="Insert Link ([text](url))"
                  >
                    <LinkIcon size={12} />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      insertMarkdown(
                        "![Figure Caption](https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1200)",
                        "\n",
                        ""
                      )
                    }
                    className="p-1.5 bg-[#F5F0EE] dark:bg-[#141416] border border-[#121212]/15 dark:border-[#383530] hover:bg-[#121212] hover:text-white dark:hover:bg-[#FAF8F5] dark:hover:text-black rounded-xs transition-colors"
                    title="Insert Image (![alt](url))"
                  >
                    <ImageIcon size={12} />
                  </button>
                </div>

                {/* Right: View Mode & Auto Beautify */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleAutoBeautify}
                    className="px-2.5 py-1 bg-[#B8860B]/15 dark:bg-[#D4AF37]/20 border border-[#B8860B]/40 dark:border-[#D4AF37]/50 text-[#8B5A2B] dark:text-[#D4AF37] font-mono text-[10.5px] font-bold uppercase rounded-xs hover:bg-[#B8860B] hover:text-white dark:hover:bg-[#D4AF37] dark:hover:text-black transition-colors flex items-center gap-1 cursor-pointer shadow-2xs"
                    title="Auto-clean spacing and beautify markdown"
                  >
                    <Wand2 size={12} />
                    <span>AUTO BEAUTIFY</span>
                  </button>

                  {/* View Mode Toggle */}
                  <div className="flex items-center border border-[#121212]/20 dark:border-[#383530] rounded-xs overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setEditorViewMode("editor")}
                      className={`px-2 py-1 font-mono text-[10px] font-bold uppercase ${
                        editorViewMode === "editor"
                          ? "bg-[#121212] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#121212]"
                          : "bg-[#FAF8F5] dark:bg-[#141416] text-[#6B655D]"
                      }`}
                    >
                      EDIT
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditorViewMode("split")}
                      className={`px-2 py-1 font-mono text-[10px] font-bold uppercase border-x border-[#121212]/20 dark:border-[#383530] ${
                        editorViewMode === "split"
                          ? "bg-[#121212] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#121212]"
                          : "bg-[#FAF8F5] dark:bg-[#141416] text-[#6B655D]"
                      }`}
                    >
                      SPLIT
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditorViewMode("preview")}
                      className={`px-2 py-1 font-mono text-[10px] font-bold uppercase ${
                        editorViewMode === "preview"
                          ? "bg-[#121212] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#121212]"
                          : "bg-[#FAF8F5] dark:bg-[#141416] text-[#6B655D]"
                      }`}
                    >
                      PREVIEW
                    </button>
                  </div>
                </div>
              </div>

              {/* Editor + Live Preview Container */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 min-h-[380px]">
                {/* Editor Textarea */}
                {(editorViewMode === "split" || editorViewMode === "editor") && (
                  <div
                    className={`${
                      editorViewMode === "split" ? "lg:col-span-6" : "lg:col-span-12"
                    } flex flex-col`}
                  >
                    <textarea
                      ref={textareaRef}
                      required
                      value={editingBlog.content || ""}
                      onChange={(e) =>
                        setEditingBlog({ ...editingBlog, content: e.target.value })
                      }
                      placeholder="Write your article content in Markdown format..."
                      className="w-full flex-1 min-h-[380px] max-h-[500px] p-4 font-mono text-[12.5px] leading-relaxed bg-[#FAF8F5] dark:bg-[#141416] border border-[#121212]/30 dark:border-[#383530] text-[#121212] dark:text-[#FAF8F5] focus:outline-none focus:border-[#121212] dark:focus:border-[#D4AF37] rounded-xs resize-y"
                    />
                  </div>
                )}

                {/* Live Rendered Markdown Preview */}
                {(editorViewMode === "split" || editorViewMode === "preview") && (
                  <div
                    className={`${
                      editorViewMode === "split" ? "lg:col-span-6" : "lg:col-span-12"
                    } border border-[#121212]/30 dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] rounded-xs p-5 max-h-[500px] overflow-y-auto`}
                  >
                    <div className="flex items-center justify-between pb-2 mb-3 border-b border-[#121212]/10 dark:border-[#383530]">
                      <span className="font-mono text-[10px] font-bold text-[#8B5A2B] dark:text-[#D4AF37] uppercase tracking-widest flex items-center gap-1">
                        <Eye size={12} />
                        <span>LIVE ARTICLE PREVIEW</span>
                      </span>
                      <span className="font-mono text-[10px] text-[#6B655D] dark:text-[#9A9188]">
                        {currentWords} words | ~{currentReadTime} min read
                      </span>
                    </div>
                    <MarkdownRenderer content={editingBlog.content || "*No content written yet...*"} />
                  </div>
                )}
              </div>
            </div>

            {/* ── COVER IMAGE & TAGS ────────────────────────────── */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-[#121212]/15 dark:border-[#383530]">
              <div className="sm:col-span-2">
                <ImageUploadField
                  label="Article Cover Graphic / Photo"
                  value={editingBlog.coverImage || ""}
                  onChange={(url) => setEditingBlog({ ...editingBlog, coverImage: url })}
                  aspectRatio="landscape"
                  helperText="Recommended size: 1200x630 (16:9 ratio). Upload a file or choose from Media Library."
                />
              </div>

              <div className="sm:col-span-2">
                <FormField label="Tags / Tech Keywords">
                  <TagsInput
                    tags={editingBlog.tags || []}
                    onChange={(tags) => setEditingBlog({ ...editingBlog, tags })}
                    placeholder="Type keyword and press Enter (e.g. Node.js, Next.js, Architecture)..."
                  />
                </FormField>
              </div>
            </div>

            {/* ── PUBLISHING & STATUS TOGGLES ───────────────────── */}
            <div className="pt-3 border-t border-[#121212]/15 dark:border-[#383530] grid grid-cols-1 sm:grid-cols-2 gap-4">
              <SwitchToggle
                label="Featured Article (Spotlight on Homepage & Archive)"
                checked={!!editingBlog.featured}
                onChange={(checked) => setEditingBlog({ ...editingBlog, featured: checked })}
              />

              <SwitchToggle
                label="Published & Live (Visible to public visitors)"
                checked={editingBlog.published !== false}
                onChange={(checked) => setEditingBlog({ ...editingBlog, published: checked })}
              />
            </div>

            {/* Form Action Buttons */}
            <div className="flex items-center justify-between pt-4 border-t border-[#121212]/15 dark:border-[#383530]">
              <span className="font-mono text-[10.5px] text-[#6B655D] dark:text-[#9A9188]">
                {editingBlog.id ? `ID: #${editingBlog.id}` : "NEW UNCOMMITTED POST"}
              </span>

              <div className="flex items-center gap-2">
                <Button type="button" variant="secondary" onClick={() => setModalOpen(false)}>
                  CANCEL
                </Button>
                <Button type="submit" variant="primary" loading={saving} icon={<Check size={13} />}>
                  SAVE ARTICLE
                </Button>
              </div>
            </div>
          </form>
        </AdminModal>
      )}
    </AdminLayout>
  );
}
