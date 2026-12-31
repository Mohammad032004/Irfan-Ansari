import { Schema, model, models } from "mongoose";

const ProjectSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ["Full-Stack", "Mobile", "AI / CV", "IoT"],
      required: true,
    },
    description: { type: String, required: true },
    tags: [{ type: String }],
    github: { type: String, default: "" },
    demo: { type: String, default: "" },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Project = models.Project || model("Project", ProjectSchema);
    