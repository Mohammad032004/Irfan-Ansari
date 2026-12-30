"use client";

import { useState, MouseEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { PROJECTS, Project } from "@/data/projects";

const CATEGORIES = ["All", "Full-Stack", "Mobile", "AI / CV", "IoT"] as const;

function GithubIcon({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.02 1.75 2.68 1.25 3.33.95.1-.74.4-1.25.73-1.53-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.73.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.66.79.55A11.52 11.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function TiltCard({ project }: { project: Project }) {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setRotate({ x: -y * 10, y: x * 10 });
  };

  const resetTilt = () => setRotate({ x: 0, y: 0 });

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.94, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.3 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      style={{
        perspective: 900,
      }}
      className="h-full"
    >
      <div
        className="flex h-full flex-col justify-between rounded-2xl border p-6 shadow-xl transition-transform duration-150 ease-out"
        style={{
          backgroundColor: "var(--bg-card)",
          borderColor: "var(--border)",
          transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
          transformStyle: "preserve-3d",
        }}
      >
        <div>
          <span
            className="inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wider"
            style={{
              borderColor: "var(--border)",
              color: "var(--accent)",
            }}
          >
            {project.category}
          </span>

          <h3 className="mt-4 text-xl font-bold">{project.title}</h3>
          <p
            className="mt-2 text-sm leading-relaxed"
            style={{ color: "var(--muted)" }}
          >
            {project.description}
          </p>
        </div>

        <div className="mt-6">
          <div className="flex flex-wrap gap-2">
            {project.tech.map((item) => (
              <span
                key={item}
                className="rounded-md px-2 py-1 text-xs font-medium"
                style={{
                  backgroundColor: "var(--bg)",
                  color: "var(--muted)",
                }}
              >
                {item}
              </span>
            ))}
          </div>

          {(project.github || project.demo) && (
            <div
              className="mt-5 flex items-center gap-4 border-t pt-4"
              style={{ borderColor: "var(--border)" }}
            >
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium hover:opacity-80"
                  style={{ color: "var(--text)" }}
                >
                  <GithubIcon size={14} /> Code
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium hover:opacity-80"
                  style={{ color: "var(--accent)" }}
                >
                  <ExternalLink size={14} /> Live Demo
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export function ProjectsGrid() {
  const [active, setActive] = useState<(typeof CATEGORIES)[number]>("All");

  const filtered =
    active === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === active);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-20">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Featured Projects
          </h2>
          <p
            className="mt-2 text-sm sm:text-base"
            style={{ color: "var(--muted)" }}
          >
            Hover cards for 3D tilt, or filter by stack.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const isActive = active === cat;
            return (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className="relative rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors"
                style={{
                  borderColor: isActive ? "var(--accent)" : "var(--border)",
                  backgroundColor: isActive ? "var(--accent)" : "var(--bg-card)",
                  color: isActive ? "#000000" : "var(--text)",
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <motion.div
        layout
        className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <TiltCard key={project.id} project={project} />
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
