import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeProvider";

const inter = Inter({ subsets: ["latin"] });

const SITE_URL = "https://irfan-ansari.vercel.app"; // Update after deploying

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Mohammad Irfan Ansari | Full-Stack Developer & AI Engineer",
    template: "%s | Mohammad Irfan Ansari",
  },
  description:
    "Portfolio of Mohammad Irfan Ansari — Full-Stack Developer, AI Engineer, Flutter Builder, and IoT Hardware Prototyper based in Lucknow, India.",
  keywords: [
    "Mohammad Irfan Ansari",
    "Full-Stack Developer",
    "AI Engineer",
    "Next.js Portfolio",
    "Flutter Developer",
    "Zentra",
    "Lucknow",
  ],
  authors: [{ name: "Mohammad Irfan Ansari" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Mohammad Irfan Ansari",
    title: "Mohammad Irfan Ansari | Full-Stack Developer & AI Engineer",
    description:
      "Building full-stack SaaS platforms, cross-platform Flutter apps, and AI-integrated software products.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Mohammad Irfan Ansari Portfolio Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohammad Irfan Ansari | Full-Stack Developer & AI Engineer",
    description:
      "Full-Stack SaaS, AI Engineering, Flutter Apps & IoT Hardware.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="obsidian" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
