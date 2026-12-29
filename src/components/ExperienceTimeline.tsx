"use client";

import { type KeyboardEvent, type ReactNode, useEffect, useRef, useState } from "react";
import type { ExperienceItem } from "@/content/types";
import { Icon } from "./Icon";

type ExperienceTimelineProps = {
  label: string;
  items: ExperienceItem[];
  /** Description of each job, in the same order; rendered on the server. */
  bodies: ReactNode[];
};

/** Offset of the first tab, so the dot starts in place before anything is measured. */
const FIRST_TAB_TOP = 12;

/** Index picked by a key, or null for a key the timeline does not handle. */
function nextIndex(key: string, active: number, count: number): number | null {
  switch (key) {
    case "ArrowDown":
    case "ArrowRight":
      return (active + 1) % count;
    case "ArrowUp":
    case "ArrowLeft":
      return (active + count - 1) % count;
    case "Home":
      return 0;
    case "End":
      return count - 1;
    default:
      return null;
  }
}

export function ExperienceTimeline({ label, items, bodies }: ExperienceTimelineProps) {
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const panelsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(0);
  // Where the dot sits and how tall the white card is; null until the first measurement.
  const [position, setPosition] = useState<{ top: number; height: number } | null>(null);

  useEffect(() => {
    const tab = tabsRef.current[active];
    const panel = panelsRef.current[active];
    if (!tab || !panel) return;
    // Reports right after observe() and again whenever a font or the window changes the layout.
    const observer = new ResizeObserver(() => {
      if (panel.offsetHeight > 0) setPosition({ top: tab.offsetTop, height: panel.offsetHeight });
    });
    observer.observe(tab);
    observer.observe(panel);
    return () => observer.disconnect();
  }, [active]);

  const onKeyDown = (event: KeyboardEvent) => {
    const next = nextIndex(event.key, active, items.length);
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    tabsRef.current[next]?.focus();
  };

  return (
    <div className="timeline">
      <div
        role="tablist"
        aria-orientation="vertical"
        aria-label={label}
        onKeyDown={onKeyDown}
        className="timeline-tabs"
      >
        {items.map((job, i) => (
          <button
            key={job.title}
            ref={(element) => {
              tabsRef.current[i] = element;
            }}
            type="button"
            role="tab"
            id={`job-tab-${i}`}
            aria-controls={`job-panel-${i}`}
            aria-selected={i === active}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className="timeline-tab"
          >
            <span className="tabular-nums">{job.period}</span>
            <strong className="text-[19px] font-bold">{job.title}</strong>
            <span>{job.role}</span>
          </button>
        ))}
        <span
          aria-hidden="true"
          className="timeline-dot"
          style={{ transform: `translateY(${position?.top ?? FIRST_TAB_TOP}px)` }}
        />
      </div>

      <div className="timeline-panels">
        {position && <div aria-hidden="true" className="timeline-card" style={{ height: position.height }} />}
        {items.map((job, i) => (
          <div
            key={job.title}
            ref={(element) => {
              panelsRef.current[i] = element;
            }}
            role="tabpanel"
            id={`job-panel-${i}`}
            aria-labelledby={`job-tab-${i}`}
            // Until the card is measured, the panel brings its own background.
            className={`timeline-panel ${i === active ? "is-active" : ""} ${position ? "" : "bg-white"}`}
          >
            <p className="mb-1 text-lg font-semibold text-muted">{job.employer}</p>
            <h3 className="text-[clamp(26px,2.6vw,34px)]/[1.2] font-[750]">{job.title}</h3>
            <p className="mt-4 flex flex-wrap gap-x-7 gap-y-1.5 text-muted">
              <span className="flex items-center gap-2.25 tabular-nums">
                <Icon name="calendar" className="size-4.5" />
                {job.period}
              </span>
              <span className="flex items-center gap-2.25">
                <Icon name="code" className="size-4.5" />
                {job.role}
              </span>
            </p>
            <div className="mt-6.5 border-t border-line pt-6.5">{bodies[i]}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
