"use client";

import { useEffect, useState, FormEvent } from "react";
import { Trash2, Plus, ExternalLink, Github } from "lucide-react";

interface ProjectItem {
  _id: string;
  title: string;
  category: "Full-Stack" | "Mobile" | "AI / CV" | "IoT";
  description: string;
  tags: string[];
  github?: string;
  demo?: string;
  featured?: boolean;
}

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<ProjectItem["category"]>("Full-Stack");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState("");
  const [github, setGithub] = useState("");
  const [demo, setDemo] = useState("");

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/projects");
      const data = await res.json();
      setProjects(data.projects || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleAdd = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/admin/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, category, description, tags, github, demo }),
      });

      if (res.ok) {
        setTitle("");
        setDescription("");
        setTags("");
        setGithub("");
        setDemo("");
        await fetchProjects();
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    const res = await fetch(`/api/admin/projects/${id}`, { method: "DELETE" });
    if (res.ok) {
      setProjects((prev) => prev.filter((p) => p._id !== id));
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-10">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight">Projects</h1>
        <p className="mt-1 text-sm" style={{ color: "var(--muted)" }}>
          Add or remove projects displayed on your live portfolio.
        </p>
      </div>

      {/* Add Project Form */}
      <form
        onSubmit={handleAdd}
        className="space-y-4 rounded-2xl border p-6"
        style={{
          backgroundColor: "var(--bg-card)",
          borderColor: "var(--border)",
        }}
      >
        <h2 className="flex items-center gap-2 text-lg font-bold">
          <Plus size={18} style={{ color: "var(--accent)" }} />
          Add New Project
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <input
            required
            placeholder="Project Title (e.g. Restova)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="rounded-xl border px-4 py-2.5 text-sm outline-none"
            style={{ backgroundColor: "var(--bg)", borderColor: "var(--border)", color: "var(--text)" }}
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as ProjectItem["category"])}
            className="rounded-xl border px-4 py-2.5 text-sm outline-none"
            style={{ backgroundColor: "var(--bg)", borderColor: "var(--border)", color: "var(--text)" }}
          >
            <option value="Full-Stack">Full-Stack</option>
            <option value="Mobile">Mobile</option>
            <option value="AI / CV">AI / CV</option>
            <option value="IoT">IoT</option>
          </select>
        </div>

        <textarea
          required
          rows={3}
          placeholder="Short project description..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full rounded-xl border px-4 py-2.5 text-sm outline-none"
          style={{ backgroundColor: "var(--bg)", borderColor: "var(--border)", color: "var(--text)" }}
        />

        <div className="grid gap-4 sm:grid-cols-3">
          <input
            placeholder="Tags (comma separated: Next.js, MongoDB)"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            className="rounded-xl border px-4 py-2.5 text-sm outline-none"
            style={{ backgroundColor: "var(--bg)", borderColor: "var(--border)", color: "var(--text)" }}
          />
          <input
            placeholder="GitHub URL (optional)"
            value={github}
            onChange={(e) => setGithub(e.target.value)}
            className="rounded-xl border px-4 py-2.5 text-sm outline-none"
            style={{ backgroundColor: "var(--bg)", borderColor: "var(--border)", color: "var(--text)" }}
          />
          <input
            placeholder="Live Demo URL (optional)"
            value={demo}
            onChange={(e) => setDemo(e.target.value)}
            className="rounded-xl border px-4 py-2.5 text-sm outline-none"
            style={{ backgroundColor: "var(--bg)", borderColor: "var(--border)", color: "var(--text)" }}
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="rounded-full px-6 py-2.5 text-sm font-semibold text-black transition-transform hover:scale-105 disabled:opacity-60"
          style={{ backgroundColor: "var(--accent)" }}
        >
          {submitting ? "Saving..." : "Save Project"}
        </button>
      </form>

      {/* Projects List */}
      <div className="space-y-3">
        <h2 className="text-lg font-bold">Saved Projects ({projects.length})</h2>

        {loading ? (
          <p className="text-sm" style={{ color: "var(--muted)" }}>
            Loading projects...
          </p>
        ) : projects.length === 0 ? (
          <p className="text-sm" style={{ color: "var(--muted)" }}>
            No projects in MongoDB yet. Add your first one above.
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {projects.map((p) => (
              <div
                key={p._id}
                className="flex flex-col justify-between rounded-2xl border p-5"
                style={{
                  backgroundColor: "var(--bg-card)",
                  borderColor: "var(--border)",
                }}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span
                        className="text-[11px] font-semibold uppercase tracking-wider"
                        style={{ color: "var(--accent)" }}
                      >
                        {p.category}
                      </span>
                      <h3 className="mt-1 text-lg font-bold">{p.title}</h3>
                    </div>
                    <button
                      onClick={() => handleDelete(p._id)}
                      aria-label={`Delete ${p.title}`}
                      className="rounded-lg p-2 text-rose-400 transition-colors hover:bg-rose-500/10"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <p className="mt-2 text-sm" style={{ color: "var(--muted)" }}>
                    {p.description}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-3 border-t" style={{ borderColor: "var(--border)" }}>
                  <div className="flex flex-wrap gap-1.5">
                    {p.tags?.map((t) => (
                      <span
                        key={t}
                        className="rounded px-2 py-0.5 text-xs"
                        style={{ backgroundColor: "var(--bg)", color: "var(--muted)" }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    {p.github && (
                      <a href={p.github} target="_blank" rel="noreferrer" style={{ color: "var(--muted)" }}>
                        <Github size={15} />
                      </a>
                    )}
                    {p.demo && (
                      <a href={p.demo} target="_blank" rel="noreferrer" style={{ color: "var(--accent)" }}>
                        <ExternalLink size={15} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
