import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Project } from "@/models/Project";

export async function GET() {
  try {
    await connectDB();
    const projects = await Project.find().sort({ order: 1, createdAt: -1 }).lean();
    return NextResponse.json({ projects }, { status: 200 });
  } catch (err) {
    console.error("GET /api/admin/projects error:", err);
    return NextResponse.json({ error: "Failed to load projects" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await connectDB();
    const body = await req.json();

    const project = await Project.create({
      title: String(body.title ?? "").trim(),
      category: body.category,
      description: String(body.description ?? "").trim(),
      tags: Array.isArray(body.tags)
        ? body.tags
        : String(body.tags ?? "")
            .split(",")
            .map((t: string) => t.trim())
            .filter(Boolean),
      github: String(body.github ?? "").trim(),
      demo: String(body.demo ?? "").trim(),
      featured: Boolean(body.featured),
    });

    return NextResponse.json({ project }, { status: 201 });
  } catch (err) {
    console.error("POST /api/admin/projects error:", err);
    return NextResponse.json({ error: "Failed to create project" }, { status: 400 });
  }
}
