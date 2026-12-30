"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, Terminal } from "lucide-react";

const ROLES = [
  "Full-Stack Developer",
  "AI Engineer",
  "IoT & Hardware Builder",
  "Mobile App Developer",
];

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const { scrollY } = useScroll();
  const yParallax = useTransform(scrollY, [0, 500], [0, 110]);
  const opacityFade = useTransform(scrollY, [0, 420], [1, 0.25]);

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="top"
      className="relative flex min-h-[88vh] items-center justify-center overflow-hidden px-6 pt-24 pb-16"
    >
      <motion.div
        style={{ y: yParallax, opacity: opacityFade }}
        className="relative z-10 mx-auto max-w-4xl text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium uppercase tracking-widest"
          style={{
            backgroundColor: "var(--bg-card)",
            borderColor: "var(--border)",
            color: "var(--accent)",
          }}
        >
          <Terminal size={14} />
          Available for collaborations & AI builds
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="text-4xl font-extrabold tracking-tight sm:text-6xl md:text-7xl"
        >
          Mohammad Irfan Ansari
        </motion.h1>

        <motion.div
          key={roleIndex}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.35 }}
          className="mt-4 h-9 text-lg font-medium sm:text-2xl"
          style={{ color: "var(--accent)" }}
        >
          {ROLES[roleIndex]}
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.18 }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed sm:text-lg"
          style={{ color: "var(--muted)" }}
        >
          Building full-stack web platforms, cross-platform Flutter apps, and
          AI-integrated software products—from multi-tenant SaaS systems to
          custom ESP32 hardware.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.28 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-black transition-transform hover:scale-105"
            style={{ backgroundColor: "var(--accent)" }}
          >
            View Projects
            <ArrowDownRight size={18} />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center rounded-full border px-6 py-3 text-sm font-semibold transition-colors hover:opacity-90"
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border)",
              color: "var(--text)",
            }}
          >
            Get in Touch
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
