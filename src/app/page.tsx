import { Hero } from "@/components/Hero";
import { ProjectsGrid } from "@/components/ProjectsGrid";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";

export default function HomePage() {
  return (
    <main className="relative min-h-screen">
      <Hero />
      <ProjectsGrid />

      <footer
        id="contact"
        className="border-t px-6 py-12 text-center text-sm"
        style={{
          borderColor: "var(--border)",
          color: "var(--muted)",
        }}
      >
        <p>© {new Date().getFullYear()} Mohammad Irfan Ansari. Built with Next.js & Framer Motion.</p>
      </footer>

      <ThemeSwitcher />
    </main>
  );
}
