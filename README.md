# Mohammad Irfan Ansari — Developer Portfolio

Personal portfolio website built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**. Features a 5-theme dynamic engine, scroll-linked animations, 3D tilt project cards, a theme-reactive particle canvas, a dedicated About page, and a live contact form powered by Resend.

## ✨ Features

- **5-Theme Switcher:** Switch between **Obsidian Neon**, **Cyber Crimson**, **Emerald Terminal**, **Minimal Light**, and **Sunset Synthwave** using a floating palette button. Theme preference persists via `localStorage`.
- **Theme-Reactive Particle Canvas:** Lightweight HTML5 Canvas background that dynamically updates node and link colors to match the active theme.
- **Scroll-Linked Animations & Parallax:** Smooth Framer Motion parallax hero, top scroll progress bar, active scroll-spy navbar, and a scroll-driven vertical timeline.
- **3D Tilt Project Cards:** Filterable project showcase (`All`, `Full-Stack`, `Mobile`, `AI / CV`, `IoT`) with mouse-tracking 3D tilt effects.
- **Infinite Tech Stack Marquee:** Dual-row horizontal scrolling marquee highlighting full-stack, mobile, AI, and IoT tools.
- **Dedicated About Page (`/about`):** Overview of background, focus areas, education, and current ventures.
- **Contact Form with Email Delivery:** Server-side Next.js API route (`/api/contact`) integrated with **Resend** to deliver inquiries directly to Gmail with `replyTo` support.
- **SEO & OpenGraph Ready:** Configured metadata, OpenGraph, and Twitter Card tags via Next.js App Router metadata API.

## 🛠️ Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 + CSS Custom Properties
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Email Service:** Resend
- **Deployment:** Vercel

## 📂 Project Structure

```text
src/
├── app/
│   ├── about/
│   │   └── page.tsx         # Dedicated About Me page
│   ├── api/
│   │   └── contact/
│   │       └── route.ts     # Resend contact form POST endpoint
│   ├── globals.css          # Tailwind v4 + 5 CSS variable themes
│   ├── layout.tsx           # Root layout, fonts, SEO metadata, ThemeProvider
│   └── page.tsx             # Main portfolio landing page
├── components/
│   ├── Contact.tsx          # Contact form with validation & feedback
│   ├── Hero.tsx             # Parallax hero with animated role switcher
│   ├── Navbar.tsx           # Scroll-spy navbar, mobile drawer & progress bar
│   ├── ParticleCanvas.tsx   # Theme-reactive node-link canvas background
│   ├── ProjectsGrid.tsx     # Filterable 3D tilt project cards
│   ├── TechMarquee.tsx      # Dual-row infinite skills marquee
│   ├── ThemeSwitcher.tsx    # Floating 5-theme selector widget
│   └── Timeline.tsx         # Scroll-linked experience & leadership timeline
├── context/
│   └── ThemeProvider.tsx    # Client theme state & localStorage persistence
└── data/
    └── projects.ts          # Typed portfolio project entries
