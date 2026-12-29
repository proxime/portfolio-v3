import type { Content, ProjectItem } from "@/content/types";

type ProjectPartProps = { project: ProjectItem; copy: Content["projects"]; className?: string };

export function ProjectStatus({ project, copy, className = "" }: ProjectPartProps) {
  if (!project.status) return null;
  const wip = project.status === "wip";
  return (
    <p className={`status ${wip ? "status-wip" : ""} ${className}`}>
      {wip ? copy.statusWip : copy.statusLive}
    </p>
  );
}

/** Demo and code links; nothing at all for a project that has neither. */
export function ProjectLinks({ project, copy, className = "" }: ProjectPartProps) {
  const links = [
    { label: copy.demo, href: project.demoUrl },
    { label: copy.code, href: project.codeUrl },
  ].filter((link) => link.href);
  if (links.length === 0) return null;

  return (
    // Above the stretched hit area of the card's title button.
    <div className={`relative z-1 flex w-fit gap-7 ${className}`}>
      {links.map(({ label, href }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${label}: ${project.title}`}
          className="link inline-block py-2 font-semibold"
        >
          {label}
        </a>
      ))}
    </div>
  );
}
