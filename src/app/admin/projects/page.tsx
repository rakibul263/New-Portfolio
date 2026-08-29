"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Plus, Edit, Trash2, Copy, ExternalLink, Sparkles, FolderGit2, Star, Image as ImageIcon, X } from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminTable, Column } from "@/components/admin/AdminTable";
import { AdminModal } from "@/components/admin/AdminModal";
import { ConfirmModal } from "@/components/admin/ConfirmModal";
import { FormField, TextInput, TextArea, SelectInput, SwitchToggle, TagsInput, Button } from "@/components/admin/FormControls";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import { useToast } from "@/components/admin/AdminToast";
import { ProjectItem } from "@/types/cms";

export default function ProjectsAdminPage() {
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [activeCategoryTab, setActiveCategoryTab] = useState<string>("all");
  const [loading, setLoading] = useState(true);

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Partial<ProjectItem> | null>(null);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const { success, error } = useToast();

  const fetchProjects = async () => {
    try {
      const res = await fetch("/api/admin/projects");
      if (res.ok) {
        const data = await res.json();
        setProjects(data.projects || []);
      }
    } catch {
      error("Failed to load projects catalog.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleOpenNew = () => {
    setEditingProject({
      title: "",
      subtitle: "",
      slug: "",
      category: "fullstack",
      description: "",
      longDescription: "",
      thumbnail: "",
      gallery: [],
      stack: ["Next.js", "TypeScript", "Tailwind CSS"],
      liveUrl: "",
      githubUrl: "",
      metrics: "99.9% Uptime • Sub-150ms Latency",
      highlights: ["Sub-second page rendering", "High-throughput database architecture"],
      challenges: "Optimizing database queries under heavy concurrent load and synchronizing distributed cache states.",
      futureImprovements: "Implement edge-caching layer, WebSocket live collaboration, and automated end-to-end integration test suites.",
      featured: false,
      year: new Date().getFullYear().toString(),
      sortOrder: projects.length + 1,
      published: true,
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (project: ProjectItem) => {
    setEditingProject({ ...project });
    setModalOpen(true);
  };

  const handleDuplicate = (project: ProjectItem) => {
    const duplicated: Partial<ProjectItem> = {
      ...project,
      id: undefined,
      title: `${project.title} (COPY)`,
      slug: `${project.slug}-copy`,
      sortOrder: projects.length + 1,
    };
    setEditingProject(duplicated);
    setModalOpen(true);
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject || !editingProject.title) {
      error("Project title is required.");
      return;
    }

    setSaving(true);
    try {
      const isNew = !editingProject.id;
      const res = await fetch("/api/admin/projects", {
        method: isNew ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(isNew ? editingProject : { item: editingProject }),
      });

      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || "Failed to save project.");
      }

      setProjects(data.projects);
      success(isNew ? "New project created." : "Project updated successfully.");
      setModalOpen(false);
      setEditingProject(null);
    } catch (err: any) {
      error(err.message || "Failed to save project.");
    } finally {
      setSaving(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTargetId) return;

    try {
      const res = await fetch(`/api/admin/projects?id=${deleteTargetId}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || "Failed to delete project.");
      }
      setProjects(data.projects);
      success("Project removed from catalog.");
    } catch (err: any) {
      error(err.message || "Failed to delete project.");
    } finally {
      setDeleteTargetId(null);
    }
  };

  const handleTogglePublished = async (project: ProjectItem) => {
    const updated = { ...project, published: !project.published };
    try {
      const res = await fetch("/api/admin/projects", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ item: updated }),
      });
      const data = await res.json();
      if (res.ok) {
        setProjects(data.projects);
        success(`Project ${updated.published ? "published" : "drafted"}.`);
      }
    } catch {
      error("Failed to update status.");
    }
  };

  const handleToggleFeatured = async (project: ProjectItem) => {
    const updated = { ...project, featured: !project.featured };
    try {
      const res = await fetch("/api/admin/projects", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ item: updated }),
      });
      const data = await res.json();
      if (res.ok) {
        setProjects(data.projects);
        success(`Project ${updated.featured ? "marked as featured" : "unmarked"}.`);
      }
    } catch {
      error("Failed to update status.");
    }
  };

  const displayedProjects =
    activeCategoryTab === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategoryTab);

  const filterTabs = [
    { id: "all", label: "ALL BUILDS", count: projects.length },
    { id: "fullstack", label: "FULL-STACK", count: projects.filter((p) => p.category === "fullstack").length },
    { id: "ai", label: "AI & AGENTS", count: projects.filter((p) => p.category === "ai").length },
    { id: "backend", label: "BACKEND", count: projects.filter((p) => p.category === "backend").length },
    { id: "frontend", label: "FRONTEND", count: projects.filter((p) => p.category === "frontend").length },
  ];

  const columns: Column<ProjectItem>[] = [
    {
      key: "title",
      header: "PROJECT TITLE & STACK",
      sortable: true,
      render: (item) => (
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleToggleFeatured(item)}
              className="text-[#6B655D] hover:text-[#B8860B] transition-colors cursor-pointer"
              title={item.featured ? "Featured on Home" : "Click to feature"}
            >
              <Star
                size={14}
                className={item.featured ? "fill-[#B8860B] text-[#B8860B]" : "text-[#8A8178]"}
              />
            </button>
            <span className="font-mono font-bold text-[13px] text-[#121212] dark:text-[#FAF8F5]">{item.title}</span>
          </div>

          <p className="font-sans text-[11px] text-[#6B655D] dark:text-[#9A9188] line-clamp-1 max-w-md">
            {item.subtitle || item.description}
          </p>

          <div className="flex flex-wrap gap-1 pt-0.5">
            {(item.stack || []).slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="text-[9px] font-mono font-medium px-1.5 py-0.2 bg-[#FAF8F5] dark:bg-[#1C1C1F] border border-[#121212]/15 dark:border-[#383530] text-[#4A453E] dark:text-[#C5BEB4]"
              >
                {tech}
              </span>
            ))}
            {(item.stack || []).length > 4 && (
              <span className="text-[9px] font-mono text-[#8A8178] dark:text-[#9A9188]">
                +{(item.stack || []).length - 4}
              </span>
            )}
          </div>
        </div>
      ),
    },
    {
      key: "category",
      header: "DOMAIN",
      sortable: true,
      render: (item) => (
        <span className="px-2 py-0.5 bg-[#F5F0EE] dark:bg-[#1C1C1F] border border-[#121212]/20 dark:border-[#383530] font-mono text-[10px] uppercase font-bold text-[#121212] dark:text-[#FAF8F5] rounded-xs">
          {item.category}
        </span>
      ),
    },
    {
      key: "year",
      header: "YEAR",
      sortable: true,
      render: (item) => <span className="font-mono text-[11px] font-bold text-[#121212] dark:text-[#FAF8F5]">{item.year}</span>,
    },
    {
      key: "published",
      header: "STATUS",
      render: (item) => (
        <button
          onClick={() => handleTogglePublished(item)}
          className={`px-2 py-0.5 text-[9.5px] font-mono font-bold uppercase rounded-xs cursor-pointer ${
            item.published
              ? "bg-[#16A34A]/10 text-[#16A34A] dark:text-[#4ADE80] border border-[#16A34A]/30"
              : "bg-[#6B655D]/10 text-[#6B655D] dark:text-[#9A9188] border border-[#6B655D]/30"
          }`}
        >
          {item.published ? "PUBLISHED" : "DRAFT"}
        </button>
      ),
    },
  ];

  return (
    <AdminLayout>
      <AdminPageHeader
        sectionNum="06. PROJECTS"
        title="Projects & Applications Catalog"
        subtitle="Manage full-stack platforms, architecture highlights, tech stacks, and live deployment links."
        actions={
          <Button variant="primary" onClick={handleOpenNew} icon={<Plus size={14} />}>
            CREATE PROJECT
          </Button>
        }
      />

      <AdminTable
        columns={columns}
        data={displayedProjects}
        searchKeys={["title", "subtitle", "description", "category", "year", "stack"]}
        searchPlaceholder="Search projects by title, stack, category..."
        filterTabs={filterTabs}
        activeFilterTab={activeCategoryTab}
        onFilterTabChange={setActiveCategoryTab}
        onAddNew={handleOpenNew}
        addNewLabel="+ ADD PROJECT"
        keyExtractor={(item) => item.id}
        exportFilename="projects-catalog"
        actions={(item) => (
          <div className="flex items-center gap-1">
            {item.liveUrl && (
              <a
                href={item.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 border border-[#121212]/20 dark:border-[#383530] hover:border-[#121212] dark:hover:border-[#FAF8F5] text-[#121212] dark:text-[#FAF8F5] bg-[#FAF8F5] dark:bg-[#18181A] rounded-xs transition-colors"
                title="View live demo"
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
              variant="ghost"
              size="sm"
              onClick={() => handleDuplicate(item)}
              icon={<Copy size={11} />}
              title="Duplicate project"
            />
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

      {/* Edit / Create Modal */}
      {editingProject && (
        <AdminModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          title={editingProject.id ? "Edit Project" : "Create New Project"}
          subtitle="Configure project architecture, specifications, stack, and deployment URLs"
          badge="PORTFOLIO CATALOG"
          maxWidth="3xl"
        >
          <form onSubmit={handleSaveProject} className="space-y-5">
            {/* 01. CORE IDENTITY */}
            <div className="border-b border-[#121212]/15 dark:border-[#383530] pb-2">
              <span className="font-mono text-[10.5px] font-bold text-[#6B655D] dark:text-[#D4AF37] uppercase tracking-wider">
                01. PROJECT IDENTITY &amp; TAXONOMY
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <FormField label="Project Name / Title" required>
                  <TextInput
                    required
                    value={editingProject.title || ""}
                    onChange={(e) => {
                      const newTitle = e.target.value;
                      const autoSlug = newTitle
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, "-")
                        .replace(/^-|-$/g, "");
                      setEditingProject({
                        ...editingProject,
                        title: newTitle,
                        slug: (!editingProject.slug || editingProject.slug === editingProject.title?.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""))
                          ? autoSlug
                          : editingProject.slug,
                      });
                    }}
                    placeholder="e.g. NEXUS ENTERPRISE SAAS PLATFORM"
                  />
                </FormField>
              </div>

              <FormField label="Subtitle / Tagline">
                <TextInput
                  value={editingProject.subtitle || ""}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, subtitle: e.target.value })
                  }
                  placeholder="e.g. Real-time Multi-tenant Collaborative Workspace"
                />
              </FormField>

              <FormField label="Slug (URL identifier - /projects/[slug])">
                <TextInput
                  value={editingProject.slug || ""}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, slug: e.target.value })
                  }
                  placeholder="e.g. nexus-saas"
                />
              </FormField>

              <FormField label="Domain / Category">
                <SelectInput
                  value={editingProject.category || "fullstack"}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, category: e.target.value as any })
                  }
                  options={[
                    { label: "Full-Stack Application", value: "fullstack" },
                    { label: "AI & Agents", value: "ai" },
                    { label: "Backend & APIs", value: "backend" },
                    { label: "Frontend & UI System", value: "frontend" },
                  ]}
                />
              </FormField>

              <FormField label="Completion Year">
                <TextInput
                  value={editingProject.year || "2025"}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, year: e.target.value })
                  }
                  placeholder="2025"
                />
              </FormField>

              <div className="sm:col-span-2">
                <ImageUploadField
                  label="Project Cover / Thumbnail Image"
                  value={editingProject.thumbnail || ""}
                  onChange={(url) => setEditingProject({ ...editingProject, thumbnail: url })}
                  aspectRatio="landscape"
                  helperText="Primary banner displayed in cards and modal header"
                />
              </div>

              {/* Screenshots Gallery Section */}
              <div className="sm:col-span-2 space-y-3 p-4 border border-[#121212]/15 dark:border-[#383530] bg-[#FAF8F5]/50 dark:bg-[#141416]/50">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-mono text-[11px] font-bold text-[#121212] dark:text-[#FAF8F5] uppercase tracking-wider block">
                      Screenshots Gallery ({editingProject.gallery?.length || 0})
                    </span>
                    <span className="text-[10.5px] text-[#6B655D] dark:text-[#9A9188] font-sans">
                      Add multiple UI screenshots and product flows for the detail modal viewer
                    </span>
                  </div>
                </div>

                {/* Upload New Screenshot */}
                <ImageUploadField
                  label="Add New Screenshot to Gallery"
                  value=""
                  onChange={(newUrl) => {
                    if (newUrl) {
                      const currentGallery = editingProject.gallery || [];
                      setEditingProject({
                        ...editingProject,
                        gallery: [...currentGallery, newUrl],
                      });
                    }
                  }}
                  aspectRatio="landscape"
                  helperText="Upload image to Cloudinary and append to screenshots gallery"
                />

                {/* Existing Gallery Grid */}
                {editingProject.gallery && editingProject.gallery.length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                    {editingProject.gallery.map((imgUrl, gIdx) => (
                      <div
                        key={gIdx}
                        className="relative group border border-[#121212]/20 dark:border-[#383530] aspect-[16/9] overflow-hidden bg-black/5 dark:bg-black/40"
                      >
                        <Image
                          src={imgUrl}
                          alt={`Screenshot ${gIdx + 1}`}
                          fill
                          sizes="150px"
                          className="object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const updatedGallery = (editingProject.gallery || []).filter(
                              (_, i) => i !== gIdx
                            );
                            setEditingProject({
                              ...editingProject,
                              gallery: updatedGallery,
                            });
                          }}
                          className="absolute top-1 right-1 p-1 bg-red-600 hover:bg-red-700 text-white rounded-xs opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer shadow-xs"
                          title="Remove screenshot"
                        >
                          <X size={12} />
                        </button>
                        <span className="absolute bottom-1 left-1 px-1.5 py-0.5 bg-black/70 text-white font-mono text-[9px] font-bold">
                          #{gIdx + 1}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="sm:col-span-2">
                <FormField label="Short Summary Description (Preview Card)">
                  <TextArea
                    rows={2}
                    value={editingProject.description || ""}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, description: e.target.value })
                    }
                    placeholder="Concise 1-2 sentence overview for the homepage card..."
                  />
                </FormField>
              </div>

              <div className="sm:col-span-2">
                <FormField label="Long Technical Description (Archive Details)">
                  <TextArea
                    rows={3}
                    value={editingProject.longDescription || ""}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, longDescription: e.target.value })
                    }
                    placeholder="Deep architectural explanation of technologies, database schema, APIs, and scaling..."
                  />
                </FormField>
              </div>

              <div className="sm:col-span-2">
                <FormField label="Technologies & Stack Tags">
                  <TagsInput
                    tags={editingProject.stack || []}
                    onChange={(tags) =>
                      setEditingProject({ ...editingProject, stack: tags })
                    }
                    placeholder="Type technology (e.g. Next.js, Redis, Docker) and press Enter..."
                  />
                </FormField>
              </div>

              <div className="sm:col-span-2 border-t border-[#121212]/15 dark:border-[#383530] pt-3">
                <span className="font-mono text-[10.5px] font-bold text-[#6B655D] dark:text-[#D4AF37] uppercase tracking-wider block mb-2">
                  03. LIVE DEPLOYMENT &amp; SOURCE REPOSITORIES
                </span>
              </div>

              <FormField label="Live Demo Production URL">
                <div className="space-y-1">
                  <TextInput
                    value={editingProject.liveUrl || ""}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, liveUrl: e.target.value })
                    }
                    placeholder="https://example.com/demo"
                  />
                  {editingProject.liveUrl && (
                    <a
                      href={editingProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1 text-[10.5px] font-mono text-[#B8860B] dark:text-[#D4AF37] hover:underline pt-0.5"
                    >
                      <span>Test Live Link</span>
                      <ExternalLink size={10} />
                    </a>
                  )}
                </div>
              </FormField>

              <FormField label="GitHub Repository URL">
                <div className="space-y-1">
                  <TextInput
                    value={editingProject.githubUrl || ""}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, githubUrl: e.target.value })
                    }
                    placeholder="https://github.com/rakibul263/project"
                  />
                  {editingProject.githubUrl && (
                    <a
                      href={editingProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1 text-[10.5px] font-mono text-[#B8860B] dark:text-[#D4AF37] hover:underline pt-0.5"
                    >
                      <span>Test GitHub Link</span>
                      <ExternalLink size={10} />
                    </a>
                  )}
                </div>
              </FormField>

              <div className="sm:col-span-2">
                <FormField label="Performance & Metrics Telemetry Bar">
                  <TextInput
                    value={editingProject.metrics || ""}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, metrics: e.target.value })
                    }
                    placeholder="e.g. 99.99% Uptime • 150ms P95 Latency • 20k+ DAU"
                  />
                </FormField>
              </div>

              <div className="sm:col-span-2">
                <FormField label="Key Architectural Highlights (List)">
                  <TagsInput
                    tags={editingProject.highlights || []}
                    onChange={(h) =>
                      setEditingProject({ ...editingProject, highlights: h })
                    }
                    placeholder="Type a key feature or highlight and press Enter..."
                  />
                </FormField>
              </div>

              <div className="sm:col-span-2">
                <FormField label="Engineering Challenges & Solutions Encountered">
                  <TextArea
                    rows={3}
                    value={editingProject.challenges || ""}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, challenges: e.target.value })
                    }
                    placeholder="Detailed explanation of technical bottlenecks, architecture hurdles faced, and how you engineered the solution..."
                  />
                </FormField>
              </div>

              <div className="sm:col-span-2">
                <FormField label="Future Roadmap & Technical Improvements">
                  <TextArea
                    rows={3}
                    value={editingProject.futureImprovements || ""}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, futureImprovements: e.target.value })
                    }
                    placeholder="Upcoming features, planned microservice decouplings, performance optimizations, or AI capabilities..."
                  />
                </FormField>
              </div>
            </div>

            <div className="pt-2 border-t border-[#121212]/15 dark:border-[#383530] grid grid-cols-1 sm:grid-cols-2 gap-4">
              <SwitchToggle
                label="★ Featured on Homepage"
                checked={!!editingProject.featured}
                onChange={(checked) =>
                  setEditingProject({ ...editingProject, featured: checked })
                }
                description="Showcase prominently in the top 2 featured projects row on Home"
              />

              <SwitchToggle
                label="Published & Live"
                checked={editingProject.published !== false}
                onChange={(checked) =>
                  setEditingProject({ ...editingProject, published: checked })
                }
                description="Make this project publicly visible on the live portfolio"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-4 border-t border-[#121212]/15 dark:border-[#383530]">
              <Button type="button" variant="secondary" onClick={() => setModalOpen(false)}>
                CANCEL
              </Button>
              <Button type="submit" variant="primary" loading={saving}>
                SAVE PROJECT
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
        title="Delete Project"
        message="Are you sure you want to permanently remove this project from your portfolio catalog?"
      />
    </AdminLayout>
  );
}
