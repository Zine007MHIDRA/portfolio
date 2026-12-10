import type { PortfolioProject } from "@/lib/github";
import { ProjectLedger } from "@/components/ProjectLedger";

interface ProjectsShowcaseProps {
  featuredProjects: PortfolioProject[];
}

export function ProjectsShowcase({ featuredProjects }: ProjectsShowcaseProps) {
  return (
    <ProjectLedger
      id="selected-work"
      sectionLabel="Three Deep-Dive Builds"
      projects={featuredProjects}
    />
  );
}
