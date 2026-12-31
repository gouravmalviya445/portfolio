"use client";

import Link from "next/link";
import { useEffect, useState, useCallback, FormEvent } from "react";
import {
  ArrowLeft,
  Plus,
  Pencil,
  Trash2,
  Save,
  X,
  Database,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import type { Project, ProjectCodeLink } from "@/types";

interface FormState {
  id: number | null;
  title: string;
  description: string;
  imageUrl: string;
  liveUrl: string;
  stackText: string;
  featuresText: string;
  sortOrder: number;
  codeLinks: ProjectCodeLink[];
}

const emptyForm = (nextOrder = 1): FormState => ({
  id: null,
  title: "",
  description: "",
  imageUrl: "",
  liveUrl: "",
  stackText: "",
  featuresText: "",
  sortOrder: nextOrder,
  codeLinks: [{ label: "GitHub", url: "" }],
});

const AdminProjects: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [form, setForm] = useState<FormState>(emptyForm());
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);

  const loadProjects = useCallback(async () => {
    try {
      setIsLoading(true);
      const res = await fetch("/api/projects");
      if (!res.ok) throw new Error("Failed to load projects");
      const data = await res.json();
      setProjects(Array.isArray(data.projects) ? data.projects : []);
    } catch (err) {
      setFeedback({
        type: "error",
        text:
          err instanceof Error
            ? err.message
            : "Could not load projects from SQLite.",
      });
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  const startCreate = () => {
    const nextOrder =
      projects.reduce((max, p) => Math.max(max, p.sortOrder ?? 0), 0) + 1;
    setForm(emptyForm(nextOrder));
    setFeedback(null);
    setConfirmDeleteId(null);
  };

  const startEdit = (project: Project) => {
    setForm({
      id: project.id ?? null,
      title: project.title,
      description: project.description,
      imageUrl: project.imageUrl,
      liveUrl: project.links.live ?? "",
      stackText: project.stack.join(", "),
      featuresText: project.features.join("\n"),
      sortOrder: project.sortOrder ?? 0,
      codeLinks:
        project.links.code && project.links.code.length > 0
          ? project.links.code.map((c) => ({ ...c }))
          : [{ label: "GitHub", url: "" }],
    });
    setFeedback(null);
    setConfirmDeleteId(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const updateCodeLink = (
    idx: number,
    field: "label" | "url",
    value: string
  ) => {
    setForm((prev) => ({
      ...prev,
      codeLinks: prev.codeLinks.map((link, i) =>
        i === idx ? { ...link, [field]: value } : link
      ),
    }));
  };

  const addCodeLinkRow = () => {
    setForm((prev) => ({
      ...prev,
      codeLinks: [...prev.codeLinks, { label: "", url: "" }],
    }));
  };

  const removeCodeLinkRow = (idx: number) => {
    setForm((prev) => ({
      ...prev,
      codeLinks: prev.codeLinks.filter((_, i) => i !== idx),
    }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      imageUrl: form.imageUrl.trim(),
      sortOrder: Number(form.sortOrder) || 0,
      stack: form.stackText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      features: form.featuresText
        .split("\n")
        .map((f) => f.trim())
        .filter(Boolean),
      links: {
        live: form.liveUrl.trim() || undefined,
        code: form.codeLinks
          .map((c) => ({ label: c.label.trim(), url: c.url.trim() }))
          .filter((c) => c.label && c.url),
      },
    };

    if (!payload.title || !payload.description || !payload.imageUrl) {
      setFeedback({
        type: "error",
        text: "Title, description, and image URL are required.",
      });
      return;
    }

    try {
      setIsSaving(true);
      const isEditing = form.id !== null;
      const url = isEditing ? `/api/projects/${form.id}` : "/api/projects";
      const res = await fetch(url, {
        method: isEditing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to save project.");
      }

      await loadProjects();
      if (isEditing) {
        setFeedback({
          type: "success",
          text: `Updated "${payload.title}" in SQLite.`,
        });
      } else {
        setFeedback({
          type: "success",
          text: `Added "${payload.title}" to SQLite.`,
        });
        setForm(emptyForm((payload.sortOrder || 0) + 1));
      }
    } catch (err) {
      setFeedback({
        type: "error",
        text: err instanceof Error ? err.message : "Could not save project.",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: number, title: string) => {
    try {
      const res = await fetch(`/api/projects/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete project.");
      await loadProjects();
      if (form.id === id) {
        startCreate();
      }
      setConfirmDeleteId(null);
      setFeedback({
        type: "success",
        text: `Deleted "${title}" from SQLite.`,
      });
    } catch (err) {
      setFeedback({
        type: "error",
        text: err instanceof Error ? err.message : "Could not delete project.",
      });
    }
  };

  const previewStack = form.stackText
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const inputClass =
    "w-full px-3.5 py-2.5 bg-whiteSec border border-borderClr text-primary rounded-xs text-sm focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-colors placeholder:text-muted/70";

  return (
    <div className="min-h-screen bg-bg text-primary relative z-10">
      <header className="border-b border-borderClr bg-bg/90 backdrop-blur-xl sticky top-0 z-40">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-secondary hover:text-accent transition-colors"
            >
              <ArrowLeft size={16} />
              Back to portfolio
            </Link>
            <span className="h-4 w-px bg-borderClr hidden sm:block" />
            <div className="hidden sm:flex items-center gap-2 text-xs text-muted">
              <Database size={14} className="text-accent" />
              <span>SQLite · data/portfolio.db</span>
            </div>
          </div>

          <button
            type="button"
            onClick={startCreate}
            className="inline-flex items-center gap-1.5 bg-accent hover:bg-accentHover text-whiteSec px-4 py-2 rounded-xs text-xs font-medium transition-colors cursor-pointer"
          >
            <Plus size={14} />
            New project
          </button>
        </div>
      </header>

      <main className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 py-10 md:py-14">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-heading font-bold tracking-tight text-primary">
            Manage projects
          </h1>
          <p className="text-secondary text-sm md:text-base mt-2 max-w-2xl">
            Add new projects or update existing ones. Changes save directly to
            SQLite and appear on your portfolio immediately.
          </p>
        </div>

        {feedback && (
          <div
            role="status"
            className={`mb-8 flex items-center gap-2.5 px-4 py-3 rounded-xs border text-sm ${
              feedback.type === "success"
                ? "border-accent/40 bg-accent/10 text-primary"
                : "border-primary/25 bg-whiteSec text-primary"
            }`}
          >
            {feedback.type === "success" ? (
              <CheckCircle2 size={16} className="text-accent flex-shrink-0" />
            ) : (
              <AlertCircle size={16} className="text-accent flex-shrink-0" />
            )}
            <span>{feedback.text}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <aside className="lg:col-span-5 bg-whiteSec border border-borderClr rounded-xs overflow-hidden">
            <div className="px-5 py-4 border-b border-borderClr flex items-center justify-between">
              <h2 className="text-sm font-heading font-bold text-primary">
                Saved projects ({projects.length})
              </h2>
              <span className="text-[11px] font-mono text-muted">
                Ordered by rank
              </span>
            </div>

            {isLoading ? (
              <div className="p-8 text-sm text-muted text-center">
                Loading from SQLite...
              </div>
            ) : projects.length === 0 ? (
              <div className="p-8 text-sm text-muted text-center">
                No projects yet. Create one using the form.
              </div>
            ) : (
              <div className="divide-y divide-borderClr">
                {projects.map((project) => {
                  const isActive = form.id !== null && form.id === project.id;
                  return (
                    <div
                      key={project.id ?? project.title}
                      className={`p-4 flex gap-3.5 items-start transition-colors ${
                        isActive ? "bg-bg" : "hover:bg-bg/50"
                      }`}
                    >
                      <div className="w-16 h-11 bg-[#141414] border border-borderClr rounded-xs overflow-hidden flex-shrink-0">
                        <img
                          src={project.imageUrl}
                          alt={project.title}
                          className="w-full h-full object-contain"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-sm font-semibold text-primary truncate">
                            {project.title}
                          </h3>
                          <span className="text-[11px] font-mono text-muted flex-shrink-0">
                            #{project.sortOrder ?? 0}
                          </span>
                        </div>
                        <p className="text-xs text-secondary line-clamp-1 mt-0.5">
                          {project.description}
                        </p>

                        <div className="mt-2.5 flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => startEdit(project)}
                            className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:text-accentHover cursor-pointer"
                          >
                            <Pencil size={12} />
                            Edit
                          </button>

                          {project.links.live && (
                            <a
                              href={project.links.live}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs text-secondary hover:text-primary"
                            >
                              <ExternalLink size={12} />
                              Live
                            </a>
                          )}

                          {project.id !== undefined &&
                            (confirmDeleteId === project.id ? (
                              <span className="inline-flex items-center gap-2 ml-auto text-xs">
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleDelete(project.id!, project.title)
                                  }
                                  className="text-accent font-semibold hover:underline cursor-pointer"
                                >
                                  Confirm
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteId(null)}
                                  className="text-muted hover:text-primary cursor-pointer"
                                >
                                  Cancel
                                </button>
                              </span>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(project.id!)}
                                className="inline-flex items-center gap-1 text-xs text-muted hover:text-accent ml-auto cursor-pointer"
                              >
                                <Trash2 size={12} />
                                Delete
                              </button>
                            ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </aside>

          <section className="lg:col-span-7 bg-whiteSec border border-borderClr rounded-xs p-6 md:p-8">
            <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-borderClr">
              <div>
                <h2 className="text-lg font-heading font-bold text-primary">
                  {form.id !== null ? `Edit "${form.title}"` : "Add new project"}
                </h2>
                <p className="text-xs text-muted mt-0.5">
                  {form.id !== null
                    ? `Updating SQLite record #${form.id}`
                    : "Create a new record in SQLite"}
                </p>
              </div>
              {form.id !== null && (
                <button
                  type="button"
                  onClick={startCreate}
                  className="inline-flex items-center gap-1 text-xs text-secondary hover:text-primary cursor-pointer"
                >
                  <X size={14} />
                  Cancel edit
                </button>
              )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div className="sm:col-span-3">
                  <label
                    htmlFor="proj-title"
                    className="block text-xs font-medium text-secondary mb-1.5"
                  >
                    Project title
                  </label>
                  <input
                    id="proj-title"
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, title: e.target.value }))
                    }
                    placeholder="e.g. VidChat"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor="proj-order"
                    className="block text-xs font-medium text-secondary mb-1.5"
                  >
                    Display order
                  </label>
                  <input
                    id="proj-order"
                    type="number"
                    value={form.sortOrder}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        sortOrder: Number(e.target.value),
                      }))
                    }
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="proj-desc"
                  className="block text-xs font-medium text-secondary mb-1.5"
                >
                  Description
                </label>
                <textarea
                  id="proj-desc"
                  required
                  rows={3}
                  value={form.description}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                  placeholder="Concise summary of what the project does and how it is built."
                  className={`${inputClass} resize-none`}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="proj-img"
                    className="block text-xs font-medium text-secondary mb-1.5"
                  >
                    Screenshot / image URL
                  </label>
                  <input
                    id="proj-img"
                    type="url"
                    required
                    value={form.imageUrl}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, imageUrl: e.target.value }))
                    }
                    placeholder="https://res.cloudinary.com/..."
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor="proj-live"
                    className="block text-xs font-medium text-secondary mb-1.5"
                  >
                    Live demo URL (optional)
                  </label>
                  <input
                    id="proj-live"
                    type="url"
                    value={form.liveUrl}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, liveUrl: e.target.value }))
                    }
                    placeholder="https://project.gourav.live"
                    className={inputClass}
                  />
                </div>
              </div>

              {form.imageUrl.trim() && (
                <div className="border border-borderClr bg-[#141414] rounded-xs p-2 aspect-[16/9] max-h-48 overflow-hidden flex items-center justify-center">
                  <img
                    src={form.imageUrl.trim()}
                    alt="Preview"
                    className="w-full h-full object-contain"
                  />
                </div>
              )}

              <div>
                <label
                  htmlFor="proj-stack"
                  className="block text-xs font-medium text-secondary mb-1.5"
                >
                  Tech stack (comma-separated)
                </label>
                <input
                  id="proj-stack"
                  type="text"
                  value={form.stackText}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, stackText: e.target.value }))
                  }
                  placeholder="Go, Node.js, Next.js, PostgreSQL, Redis"
                  className={inputClass}
                />
                {previewStack.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {previewStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 bg-bg border border-borderClr text-secondary text-[11px] rounded-xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label
                  htmlFor="proj-features"
                  className="block text-xs font-medium text-secondary mb-1.5"
                >
                  Key features (one per line)
                </label>
                <textarea
                  id="proj-features"
                  rows={4}
                  value={form.featuresText}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      featuresText: e.target.value,
                    }))
                  }
                  placeholder={
                    "Microservices architecture with Go and Node.js\nRedis caching and background worker queues"
                  }
                  className={`${inputClass} resize-y`}
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-secondary">
                    Source code links
                  </span>
                  <button
                    type="button"
                    onClick={addCodeLinkRow}
                    className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:text-accentHover cursor-pointer"
                  >
                    <Plus size={13} />
                    Add link
                  </button>
                </div>

                <div className="space-y-2.5">
                  {form.codeLinks.map((link, idx) => (
                    <div
                      key={idx}
                      className="grid grid-cols-12 gap-2.5 items-center"
                    >
                      <input
                        type="text"
                        value={link.label}
                        onChange={(e) =>
                          updateCodeLink(idx, "label", e.target.value)
                        }
                        placeholder="Label (e.g. GitHub)"
                        className={`${inputClass} col-span-4`}
                      />
                      <input
                        type="url"
                        value={link.url}
                        onChange={(e) =>
                          updateCodeLink(idx, "url", e.target.value)
                        }
                        placeholder="https://github.com/..."
                        className={`${inputClass} col-span-7`}
                      />
                      <button
                        type="button"
                        onClick={() => removeCodeLinkRow(idx)}
                        className="col-span-1 flex items-center justify-center p-2 text-muted hover:text-accent cursor-pointer"
                        aria-label="Remove link row"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={isSaving}
                  className="inline-flex items-center gap-2 bg-accent hover:bg-accentHover text-whiteSec px-6 py-3 rounded-xs text-sm font-medium transition-colors cursor-pointer disabled:opacity-60"
                >
                  <Save size={15} />
                  {isSaving
                    ? "Saving..."
                    : form.id !== null
                      ? "Update project"
                      : "Save project"}
                </button>
                <button
                  type="button"
                  onClick={startCreate}
                  className="px-5 py-3 bg-bg border border-borderClr text-secondary hover:text-primary rounded-xs text-sm font-medium transition-colors cursor-pointer"
                >
                  Reset form
                </button>
              </div>
            </form>
          </section>
        </div>
      </main>
    </div>
  );
};

export default AdminProjects;
