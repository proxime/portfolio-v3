"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Content, ProjectItem } from "@/content/types";
import { Icon } from "./Icon";
import { ProjectLinks, ProjectStatus } from "./ProjectParts";
import { TechList } from "./TechList";

/** Slide of a scroll-snap track that is currently in view. */
const visibleSlide = (track: HTMLElement) => Math.round(track.scrollLeft / track.clientWidth);

function scrollToSlide(track: HTMLElement | null, target: number) {
  if (!track) return;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  track.scrollTo({ left: target * track.clientWidth, behavior: reduceMotion ? "auto" : "smooth" });
}

type ProjectDetailsProps = {
  project: ProjectItem;
  copy: Content["projects"];
  ui: Content["ui"];
  onClose: () => void;
};

/**
 * Contents of the project dialog. The gallery is a native scroll-snap row, so swiping works on touch
 * screens; the buttons, dots and arrow keys scroll it by one picture.
 */
export function ProjectDetails({ project, copy, ui, onClose }: ProjectDetailsProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const images = project.images ?? [];
  const last = images.length - 1;

  // Left and right arrow keys work while the dialog is open, wherever the focus is.
  useEffect(() => {
    const track = trackRef.current;
    const dialog = track?.closest("dialog");
    if (!track || !dialog) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (!dialog.open || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
      scrollToSlide(track, visibleSlide(track) + (event.key === "ArrowRight" ? 1 : -1));
      event.preventDefault();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <div data-surface="deep" className="modal-bar">
        {images.length > 1 && (
          <>
            {/* aria-disabled instead of disabled: a disabled button would drop the keyboard focus out of the dialog. */}
            <button
              type="button"
              className="modal-button"
              aria-label={copy.prevImage}
              aria-disabled={index === 0}
              onClick={() => scrollToSlide(trackRef.current, Math.max(0, index - 1))}
            >
              <Icon name="chevronLeft" className="size-6" strokeWidth={2.4} />
            </button>
            <button
              type="button"
              className="modal-button"
              aria-label={copy.nextImage}
              aria-disabled={index === last}
              onClick={() => scrollToSlide(trackRef.current, Math.min(last, index + 1))}
            >
              <Icon name="chevronRight" className="size-6" strokeWidth={2.4} />
            </button>
            <div className="ml-2.5 flex min-w-0">
              {images.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  className="modal-dot"
                  aria-label={`${copy.imageLabel} ${i + 1} / ${images.length}`}
                  aria-current={i === index ? "true" : undefined}
                  onClick={() => scrollToSlide(trackRef.current, i)}
                />
              ))}
            </div>
          </>
        )}
        <button type="button" className="modal-button ml-auto px-4.5 font-semibold" onClick={onClose}>
          <span className="max-xs:sr-only">{ui.close}</span>
          <Icon name="close" className="size-6" strokeWidth={2.4} />
        </button>
      </div>

      {images.length > 0 && (
        <div
          ref={trackRef}
          role="group"
          aria-label={copy.gallery}
          tabIndex={-1}
          className="modal-track"
          onScroll={(event) => setIndex(visibleSlide(event.currentTarget))}
        >
          {images.map((src, i) => (
            <div key={src} data-surface="deep" className="shot">
              {/* Shown whole: pictures that are not 16:10 get bars instead of being cropped. */}
              <Image
                src={src}
                alt={`${project.title}: ${copy.imageLabel} ${i + 1}`}
                fill
                className="object-contain"
              />
            </div>
          ))}
        </div>
      )}

      <div className="px-[clamp(20px,4.5vw,40px)] pt-[clamp(24px,4vw,36px)] pb-[clamp(28px,4.5vw,40px)]">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <h3 id="project-title" className="text-[clamp(28px,4vw,36px)]/[1.1] font-[750] font-stretch-[112%]">
            {project.title}
          </h3>
          <ProjectStatus project={project} copy={copy} />
        </div>
        {project.details.map((paragraph) => (
          <p key={paragraph} className="mt-4 text-[19px]/normal text-pretty">
            {paragraph}
          </p>
        ))}
        {project.highlights && (
          <ul className="mt-4.5 list-disc pl-5 text-muted">
            {project.highlights.map((point) => (
              <li key={point} className="py-1.25 pl-1 text-pretty">
                {point}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-6.5 border-t border-line pt-5.5">
          <TechList heading={ui.technologies} items={project.tags} />
        </div>
        <ProjectLinks project={project} copy={copy} className="mt-6" />
      </div>
    </>
  );
}
