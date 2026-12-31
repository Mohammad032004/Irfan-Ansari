import { Navbar } from "@/components/Navbar";
import { ParticleCanvas } from "@/components/ParticleCanvas";
import { Hero } from "@/components/Hero";
import { TechMarquee } from "@/components/TechMarquee";
import { ProjectsGrid } from "@/components/ProjectsGrid";
import { Timeline } from "@/components/Timeline";
import { Contact } from "@/components/Contact";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <ParticleCanvas />
      <Navbar />
      <div className="relative z-10">
        <Hero />
        <TechMarquee />
        <ProjectsGrid />
        <Timeline />
        <Contact />

        <footer
          className="border-t px-6 py-12 text-center text-sm"
          style={{
            borderColor: "var(--border)",
            color: "var(--muted)",
          }}
        >
          <p>
            © 2026 Mohammad Irfan Ansari. Built with Next.js &amp; Framer Motion.
          </p>
        </footer>
      </div>

      <ThemeSwitcher />
    </main>
  );
}
