"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Cpu,
  GraduationCap,
  MapPin,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { ParticleCanvas } from "@/components/ParticleCanvas";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";

const STATS = [
  { label: "Internships Completed", value: "3+" },
  { label: "Core Stack", value: "MERN · Next.js · Flutter" },
  { label: "Focus", value: "AI Engineering & IoT" },
  { label: "Location", value: "Lucknow, India" },
];

const PILLARS = [
  {
    icon: <Sparkles size={18} />,
    title: "Full-Stack & AI Products",
    text: "Building multi-tenant SaaS platforms like Restova and AI-integrated software products using Next.js, TypeScript, MongoDB, and local LLM workflows with Ollama.",
  },
  {
    icon: <Cpu size={18} />,
    title: "Hardware & IoT Prototyping",
    text: "Designing custom multi-layer PCBs integrating ESP32 microcontrollers, environmental sensors, and LD2410 mmWave radar modules.",
  },
  {
    icon: <ShieldCheck size={18} />,
    title: "Cybersecurity & Community",
    text: "Active in CTF competitions, VAPT, and DFIR workshops. ISC2 Candidate, Event Head of the AI Club at LPCPS, and former GeeksforGeeks Campus Ambassador.",
  },
];

export default function AboutPage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <ParticleCanvas />

      <div className="relative z-10 mx-auto max-w-4xl px-6 py-16 sm:py-24">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium transition-opacity hover:opacity-80"
          style={{ color: "var(--muted)" }}
        >
          <ArrowLeft size={16} />
          Back to Home
        </Link>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mt-10"
        >
          <span
            className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wider"
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border)",
              color: "var(--accent)",
            }}
          >
            <MapPin size={12} /> Lucknow, India
          </span>

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl">
            About Me
          </h1>

          <p
            className="mt-5 text-base leading-relaxed sm:text-lg"
            style={{ color: "var(--muted)" }}
          >
            I&apos;m <strong style={{ color: "var(--text)" }}>Mohammad Irfan Ansari</strong>,
            a third-year BCA student at Lucknow Public College of Professional Studies (LPCPS)
            transitioning toward AI engineering and building end-to-end software products.
            Whether it&apos;s a Next.js SaaS platform, a Flutter mobile app, a Python computer
            vision pipeline, or a custom ESP32 circuit board, I like taking ideas from architecture
            to live deployment.
          </p>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border p-5"
              style={{
                backgroundColor: "var(--bg-card)",
                borderColor: "var(--border)",
              }}
            >
              <p className="text-xs font-medium uppercase tracking-wider" style={{ color: "var(--muted)" }}>
                {stat.label}
              </p>
              <p className="mt-2 text-base font-bold" style={{ color: "var(--accent)" }}>
                {stat.value}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Focus Pillars */}
        <div className="mt-14 grid gap-6 sm:grid-cols-3">
          {PILLARS.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.15 + idx * 0.06 }}
              className="rounded-2xl border p-6"
              style={{
                backgroundColor: "var(--bg-card)",
                borderColor: "var(--border)",
              }}
            >
              <div
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border"
                style={{
                  borderColor: "var(--border)",
                  color: "var(--accent)",
                }}
              >
                {item.icon}
              </div>
              <h2 className="mt-4 text-lg font-bold">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Education & Venture */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.28 }}
          className="mt-12 rounded-3xl border p-8"
          style={{
            backgroundColor: "var(--bg-card)",
            borderColor: "var(--border)",
          }}
        >
          <div className="flex items-center gap-3">
            <GraduationCap size={22} style={{ color: "var(--accent)" }} />
            <h2 className="text-xl font-bold">Education &amp; Current Focus</h2>
          </div>
          <p className="mt-3 text-sm leading-relaxed sm:text-base" style={{ color: "var(--muted)" }}>
            Pursuing a Bachelor of Computer Applications (BCA), entering the sixth semester at
            LPCPS. Currently focused on launching <strong style={{ color: "var(--text)" }}>Zentra</strong>{" "}
            for custom software, AI/ML solutions, and IoT hardware, while exploring final-year
            architectures combining Web3 with AI/ML.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold text-black transition-transform hover:scale-105"
              style={{ backgroundColor: "var(--accent)" }}
            >
              Explore Projects <ArrowUpRight size={16} />
            </Link>
            <Link
              href="/#contact"
              className="inline-flex items-center rounded-full border px-5 py-2.5 text-sm font-semibold transition-opacity hover:opacity-85"
              style={{
                borderColor: "var(--border)",
                color: "var(--text)",
              }}
            >
              Get in Touch
            </Link>
          </div>
        </motion.div>
      </div>

      <ThemeSwitcher />
    </main>
  );
}
