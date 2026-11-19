import { ProjectSchema } from "./schemas.js";

export const validateProject = (project) => {
  const result = ProjectSchema.safeParse(project);

  if (!result.success) {
    console.error("Project validation failed:", result.error);
    throw new Error("Generated project has an invalid structure");
  }

  // Prevent duplicate filenames
  const names = result.data.files.map(file => file.name);

  if (new Set(names).size !== names.length) {
    throw new Error("Duplicate filenames detected");
  }

  // Prevent invalid file paths
  for (const file of result.data.files) {
    if (
      file.name.startsWith("/") ||
      file.name.includes("..") ||
      file.name.includes("\\")
    ) {
      throw new Error(`Invalid filename: ${file.name}`);
    }
  }

  return result.data;
};