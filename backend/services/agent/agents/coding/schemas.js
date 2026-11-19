import { z } from "zod";

export const GeneratedFileSchema = z.object({
  name: z.string().min(1),
  content: z.string(),
});

export const ProjectSchema = z.object({
  files: z.array(GeneratedFileSchema).min(1),
});