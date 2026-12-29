"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import type { Content, ProjectItem } from "@/content/types";
import { ProjectDetails } from "./ProjectDetails";
import { ProjectLinks, ProjectStatus } from "./ProjectParts";

/** Rendered width of a card's picture, by position in the grid (see .work in globals.css). */
function pictureSizes(index: number) {
  if (index === 0) return "(min-width: 900px) min(57vw, 725px), 100vw";
  if (index < 3) return "(min-width: 900px) min(45vw, 576px), (min-width: 640px) 50vw, 100vw";
  return "(min-width: 900px) min(30vw, 373px), (min-width: 640px) 50vw, 170px";
}

/** First screenshot, cropped from the top left corner. A project without one shows its name instead. */
function Thumbnail({ project, index }: { project: ProjectItem; index: number }) {
  const image = project.images?.[0];
  return (
    <div className="shot">
      {image ? (
        // A plain <img>, because next/image gives no srcSet while `unoptimized` is on in next.config.ts.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={image}
          srcSet={`${image.replace("/projects/", "/projects/thumbs/")} 800w, ${image} 1600w`}
          sizes={pictureSizes(index)}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 size-full object-cover object-left-top"
        />
      ) : (
        <span
          aria-hidden="true"
          className="absolute inset-0 flex items-end bg-accent p-5 text-[clamp(24px,2.4vw,32px)]/[1.05] font-[750] text-on-accent font-stretch-[118%] max-sm:p-2 max-sm:text-[17px] max-sm:font-stretch-[100%]"
        >
          {project.title}
        </span>
      )}
    </div>
  );
}

export function ProjectCards({ projects, ui }: { projects: Content["projects"]; ui: Content["ui"] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const open = (project: ProjectItem) => {
    // The dialog has to hold the new project before it opens.
    flushSync(() => setSelected(project));
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    dialog.scrollTop = 0;
  };

  return (
    <>
      <div className="work">
        {projects.items.map((project, index) => (
          <article key={project.id}>
            <Thumbnail project={project} index={index} />
            <div className="work-text">
              <ProjectStatus project={project} copy={projects} className="mb-3" />
              <h3>
                <button type="button" aria-haspopup="dialog" onClick={() => open(project)}>
                  {project.title}
                </button>
              </h3>
              <p className="mt-2 max-w-[52ch] text-pretty">{project.desc}</p>
              <p className="mt-2 max-w-[52ch] text-base text-pretty text-muted">{project.tags.join(", ")}</p>
              <ProjectLinks project={project} copy={projects} className="mt-3.5" />
            </div>
          </article>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="project-title"
        className="modal"
        // A press on the backdrop lands on the <dialog> itself; presses inside land on its children.
        onPointerDown={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        {selected && (
          // The key resets the gallery to its first picture when another project is opened.
          <ProjectDetails
            key={selected.id}
            project={selected}
            copy={projects}
            ui={ui}
            onClose={() => dialogRef.current?.close()}
          />
        )}
      </dialog>
    </>
  );
}
