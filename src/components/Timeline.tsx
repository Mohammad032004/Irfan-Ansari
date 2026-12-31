"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Briefcase, Award, Users, Cpu } from "lucide-react";

interface TimelineItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  type: "Experience" | "Internship" | "Leadership" | "Venture";
  description: string;
  highlights: string[];
  icon: "briefcase" | "award" | "users" | "cpu";
}

const TIMELINE_DATA: TimelineItem[] = [
  {
    id: "zentra",
    role: "Founder & Tech Lead",
    organization: "Zentra",
    period: "2026 – Present",
    type: "Venture",
    description:
      "Launching a technology venture focused on custom software development, AI/ML-integrated products, and IoT hardware prototyping.",
    highlights: ["Full-Stack SaaS", "AI Engineering", "ESP32 & PCB Design"],
    icon: "cpu",
  },
  {
    id: "ai-club",
    role: "Event Head & Member",
    organization: "Artificial Intelligence Club, LPCPS",
    period: "2026 – Present",
    type: "Leadership",
    description:
      "Coordinating recruitment, technical workshops, and planning the research and robotics/IoT lab layout at Lucknow Public College of Professional Studies.",
    highlights: ["Event Operations", "Student Recruitment", "Lab Planning"],
    icon: "users",
  },
  {
    id: "mern-intern",
    role: "MERN Stack Developer Intern",
    organization: "Six-Month Internship",
    period: "2026",
    type: "Internship",
    description:
      "Completed a six-month internship building full-stack web applications using MongoDB, Express, React, and Node.js.",
    highlights: ["MERN Stack", "REST APIs", "Full-Stack Delivery"],
    icon: "briefcase",
  },
  {
    id: "sysslan",
    role: "Full Stack Development Intern",
    organization: "Sysslan IT Solutions",
    period: "Remote",
    type: "Internship",
    description:
      "Developed and maintained responsive full-stack web features and deployment workflows in a remote engineering setup.",
    highlights: ["Full-Stack Web", "Remote Collaboration"],
    icon: "briefcase",
  },
  {
    id: "gfg",
    role: "Campus Ambassador (Campus Mantri)",
    organization: "GeeksforGeeks",
    period: "2026",
    type: "Leadership",
    description:
      "Organized campus adoption drives, promotional campaigns for coding challenges, and mentorship initiatives.",
    highlights: ["Community Building", "DSA Challenges", "Campus Outreach"],
    icon: "award",
  },
  {
    id: "reskilll",
    role: "Campus Ambassador (Spring Cohort)",
    organization: "Reskilll India",
    period: "2026",
    type: "Leadership",
    description:
      "Selected for the 2026 Spring Cohort to drive developer engagement, hackathons, and technical events.",
    highlights: ["Hackathons", "Developer Ecosystem"],
    icon: "award",
  },
  {
    id: "cognifyz",
    role: "Full-stack Development Intern",
    organization: "Cognifyz Technologies",
    period: "Remote",
    type: "Internship",
    description:
      "Built end-to-end web development tasks spanning frontend interfaces and backend logic.",
    highlights: ["Web Development", "Backend Integration"],
    icon: "briefcase",
  },
];

function getIcon(icon: TimelineItem["icon"]) {
  switch (icon) {
    case "cpu":
      return <Cpu size={16} />;
    case "users":
      return <Users size={16} />;
    case "award":
      return <Award size={16} />;
    default:
      return <Briefcase size={16} />;
  }
}

export function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 70%"],
  });

  const lineScale = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section id="experience" className="mx-auto max-w-4xl px-6 py-20">
      <div className="mb-14 text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Experience &amp; Leadership
        </h2>
        <p className="mt-2 text-sm sm:text-base" style={{ color: "var(--muted)" }}>
          Internships, ventures, and campus communities I have helped build.
        </p>
      </div>

      <div ref={containerRef} className="relative pl-8 sm:pl-12">
        {/* Static Background Track */}
        <div
          className="absolute top-0 bottom-0 left-3 w-[2px] sm:left-4"
          style={{ backgroundColor: "var(--border)" }}
        />

        {/* Animated Scroll-Linked Progress Line */}
        <motion.div
          style={{
            scaleY: lineScale,
            transformOrigin: "top",
            backgroundColor: "var(--accent)",
          }}
          className="absolute top-0 bottom-0 left-3 w-[2px] sm:left-4"
        />

        <div className="space-y-8">
          {TIMELINE_DATA.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20, y: 16 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="relative"
            >
              {/* Node Dot */}
              <div
                className="absolute -left-[29px] top-6 flex h-7 w-7 items-center justify-center rounded-full border sm:-left-[41px]"
                style={{
                  backgroundColor: "var(--bg-card)",
                  borderColor: "var(--accent)",
                  color: "var(--accent)",
                }}
              >
                {getIcon(item.icon)}
              </div>

              {/* Card */}
              <div
                className="rounded-2xl border p-6 shadow-xl transition-transform duration-200 hover:-translate-y-0.5"
                style={{
                  backgroundColor: "var(--bg-card)",
                  borderColor: "var(--border)",
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider"
                    style={{
                      borderColor: "var(--border)",
                      color: "var(--accent)",
                    }}
                  >
                    {item.type}
                  </span>
                  <span className="text-xs font-medium" style={{ color: "var(--muted)" }}>
                    {item.period}
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-bold sm:text-xl">{item.role}</h3>
                <p className="text-sm font-medium" style={{ color: "var(--accent)" }}>
                  {item.organization}
                </p>

                <p
                  className="mt-3 text-sm leading-relaxed"
                  style={{ color: "var(--muted)" }}
                >
                  {item.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {item.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md px-2 py-1 text-xs font-medium"
                      style={{
                        backgroundColor: "var(--bg)",
                        color: "var(--muted)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
