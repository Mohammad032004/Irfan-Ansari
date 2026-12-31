import Link from "next/link";
import { FolderKanban, Clock, MessageSquare, ArrowUpRight } from "lucide-react";
import { connectDB } from "@/lib/db";
import { Project } from "@/models/Project";

export const dynamic = "force-dynamic";

export default async function AdminOverviewPage() {
  let projectCount = 0;

  try {
    await connectDB();
    projectCount = await Project.countDocuments();
  } catch {
    projectCount = 0;
  }

  const stats = [
    {
      label: "Total Projects",
      value: projectCount,
      href: "/admin/projects",
      icon: FolderKanban,
    },
    {
      label: "Timeline Entries",
      value: "Manage",
      href: "/admin/timeline",
      icon: Clock,
    },
    {
      label: "Contact Messages",
      value: "View Inbox",
      href: "/admin/messages",
      icon: MessageSquare,
    },
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight">
          Dashboard Overview
        </h1>
        <p className="mt-1 text-sm" style={{ color: "var(--muted)" }}>
          Manage your portfolio projects, experience timeline, skills, and inquiries.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-5 sm:grid-cols-3">
        {stats.map(({ label, value, href, icon: Icon }) => (
          <Link
            key={label}
            href={href}
            className="group rounded-2xl border p-6 transition-transform duration-200 hover:-translate-y-0.5"
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border)",
            }}
          >
            <div className="flex items-center justify-between">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-xl border"
                style={{
                  borderColor: "var(--border)",
                  color: "var(--accent)",
                }}
              >
                <Icon size={18} />
              </div>
              <ArrowUpRight
                size={16}
                className="opacity-40 transition-opacity group-hover:opacity-100"
                style={{ color: "var(--accent)" }}
              />
            </div>

            <p
              className="mt-5 text-xs font-semibold uppercase tracking-wider"
              style={{ color: "var(--muted)" }}
            >
              {label}
            </p>
            <p className="mt-1 text-2xl font-bold">{value}</p>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div
        className="rounded-2xl border p-6"
        style={{
          backgroundColor: "var(--bg-card)",
          borderColor: "var(--border)",
        }}
      >
        <h2 className="text-lg font-bold">Quick Actions</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/admin/projects"
            className="rounded-full px-5 py-2.5 text-sm font-semibold text-black transition-transform hover:scale-105"
            style={{ backgroundColor: "var(--accent)" }}
          >
            + Add New Project
          </Link>
          <Link
            href="/admin/timeline"
            className="rounded-full border px-5 py-2.5 text-sm font-semibold transition-opacity hover:opacity-85"
            style={{ borderColor: "var(--border)", color: "var(--text)" }}
          >
            Edit Experience Timeline
          </Link>
          <Link
            href="/"
            target="_blank"
            className="rounded-full border px-5 py-2.5 text-sm font-semibold transition-opacity hover:opacity-85"
            style={{ borderColor: "var(--border)", color: "var(--text)" }}
          >
            Open Live Site ↗
          </Link>
        </div>
      </div>
    </div>
  );
}
