import "server-only";

import { readFile } from "node:fs/promises";
import path from "node:path";
import initialProjects from "@/data/projects.json";
import type { Project } from "@/app/admin-actions";

export async function getProjects(): Promise<Project[]> {
  try {
    const content = await readFile(path.join(process.cwd(), "data", "projects.json"), "utf8");
    const projects: unknown = JSON.parse(content);
    if (Array.isArray(projects)) return projects as Project[];
  } catch {
    // Keep the bundled project list available if the runtime filesystem is read-only.
  }
  return initialProjects as Project[];
}
