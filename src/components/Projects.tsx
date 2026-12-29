import { site } from "@/content/site";
import type { Content } from "@/content/types";
import { ProjectCards } from "./ProjectCards";
import { Section } from "./Section";

export function Projects({ projects, ui }: { projects: Content["projects"]; ui: Content["ui"] }) {
  return (
    <Section id="projects" heading={projects.heading}>
      <ProjectCards projects={projects} ui={ui} />
      <p className="mt-12">
        <a
          href={site.github}
          target="_blank"
          rel="noopener noreferrer"
          className="link inline-block py-2 font-semibold"
        >
          {projects.viewGithub}
        </a>
      </p>
    </Section>
  );
}
