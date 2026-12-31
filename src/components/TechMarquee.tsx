"use client";

import { motion } from "framer-motion";

const ROW_1 = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "Express",
  "MongoDB",
  "Mongoose",
  "Razorpay",
  "NextAuth.js",
];

const ROW_2 = [
  "Flutter",
  "Dart",
  "Python",
  "PIL",
  "torchvision",
  "Ollama",
  "ESP32",
  "PCB Design",
  "mmWave",
  "Kali Linux",
];

function MarqueeRow({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  return (
    <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <motion.div
        className="flex shrink-0 gap-3 pr-3"
        animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
      >
        {[...items, ...items].map((tech, idx) => (
          <span
            key={`${tech}-${idx}`}
            className="whitespace-nowrap rounded-full border px-5 py-2 text-sm font-medium transition-colors"
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border)",
              color: "var(--text)",
            }}
          >
            {tech}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export function TechMarquee() {
  return (
    <section id="skills" className="py-16">
      <div className="mx-auto mb-8 max-w-6xl px-6 text-center">
        <p
          className="text-xs font-semibold uppercase tracking-widest"
          style={{ color: "var(--accent)" }}
        >
          Tech Stack &amp; Tools
        </p>
      </div>
      <div className="space-y-3">
        <MarqueeRow items={ROW_1} />
        <MarqueeRow items={ROW_2} reverse />
      </div>
    </section>
  );
}
