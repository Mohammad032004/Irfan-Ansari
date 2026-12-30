export interface Project {
  id: string;
  title: string;
  category: "Full-Stack" | "Mobile" | "AI / CV" | "IoT";
  description: string;
  tech: string[];
  github?: string;
  demo?: string;
}

export const PROJECTS: Project[] = [
  {
    id: "restova",
    title: "Restova",
    category: "Full-Stack",
    description:
      "Multi-tenant SaaS QR restaurant ordering and kitchen management platform with owner dashboards and Razorpay integration.",
    tech: ["Next.js", "TypeScript", "MongoDB", "Razorpay"],
  },
  {
    id: "rupeelog",
    title: "RupeeLog",
    category: "Mobile",
    description:
      "Cross-platform personal finance and expense tracking mobile app built for fast offline-first logging.",
    tech: ["Flutter", "Dart", "Android"],
  },
  {
    id: "ghostpixel",
    title: "GhostPixel",
    category: "AI / CV",
    description:
      "Python computer vision image-processing pipeline built with PIL and torchvision transforms.",
    tech: ["Python", "PIL", "torchvision"],
  },
  {
    id: "trace-ai",
    title: "TRACE-AI",
    category: "Full-Stack",
    description:
      "Live bus tracking web application developed under the Smart Vehicles theme at CatalystHack.",
    tech: ["React", "Node.js", "Maps API"],
  },
  {
    id: "air-node",
    title: "Smart Air & Presence Node",
    category: "IoT",
    description:
      "Four-layer PCB device integrating ESP32, BME280, MH-Z19B, MQ135, LD2410 mmWave radar, and a 5-inch display.",
    tech: ["ESP32", "PCB Design", "mmWave"],
  },
];
