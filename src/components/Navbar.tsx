"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { id: "top", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const [activeId, setActiveId] = useState("top");
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const sections = NAV_LINKS.map((link) =>
      document.getElementById(link.id)
    ).filter(Boolean) as HTMLElement[];

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-40% 0px -45% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-40 border-b backdrop-blur-md"
        style={{
          backgroundColor: "color-mix(in srgb, var(--bg) 80%, transparent)",
          borderColor: "var(--border)",
        }}
      >
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link
            href="/#top"
            onClick={() => handleLinkClick("top")}
            className="text-lg font-extrabold tracking-tight"
            style={{ color: "var(--text)" }}
          >
            Irfan<span style={{ color: "var(--accent)" }}>.</span>
          </Link>

          {/* Desktop Links */}
          <ul className="hidden items-center gap-2 md:flex">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={() => handleLinkClick(link.id)}
                    className="relative rounded-full px-4 py-1.5 text-sm font-medium transition-opacity hover:opacity-100"
                    style={{
                      color: isActive ? "var(--accent)" : "var(--muted)",
                      opacity: isActive ? 1 : 0.85,
                    }}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: "spring", stiffness: 320, damping: 28 }}
                        className="absolute inset-0 -z-10 rounded-full border"
                        style={{
                          backgroundColor: "var(--bg-card)",
                          borderColor: "var(--border)",
                        }}
                      />
                    )}
                    {link.label}
                  </a>
                </li>
              );
            })}
            <li>
              <Link
                href="/about"
                onClick={() => setMobileOpen(false)}
                className="relative rounded-full px-4 py-1.5 text-sm font-medium transition-opacity hover:opacity-100"
                style={{ color: "var(--muted)", opacity: 0.85 }}
              >
                About
              </Link>
            </li>
          </ul>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="flex h-10 w-10 items-center justify-center rounded-xl border md:hidden"
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border)",
              color: "var(--text)",
            }}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>

        {/* Framer Motion Scroll Progress Bar */}
        <motion.div
          style={{
            scaleX,
            backgroundColor: "var(--accent)",
            transformOrigin: "0%",
          }}
          className="h-[2px] w-full"
        />
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed top-16 left-0 right-0 z-30 border-b px-6 py-4 backdrop-blur-lg md:hidden"
            style={{
              backgroundColor: "color-mix(in srgb, var(--bg) 95%, transparent)",
              borderColor: "var(--border)",
            }}
          >
            <ul className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={() => handleLinkClick(link.id)}
                      className="block rounded-xl border px-4 py-2.5 text-sm font-medium"
                      style={{
                        backgroundColor: isActive ? "var(--bg-card)" : "transparent",
                        borderColor: isActive ? "var(--border)" : "transparent",
                        color: isActive ? "var(--accent)" : "var(--text)",
                      }}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
              <li>
                <Link
                  href="/about"
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl border border-transparent px-4 py-2.5 text-sm font-medium"
                  style={{ color: "var(--text)" }}
                >
                  About
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
