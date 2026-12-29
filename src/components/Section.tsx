import type { ReactNode } from "react";

/** Background a section stands on; without one it is the white base. See [data-surface] in globals.css. */
export type Surface = "soft" | "deep";

type SectionProps = { id: string; heading: string; surface?: Surface; children: ReactNode };

/** Page section: surface, container, vertical rhythm and the wide heading. */
export function Section({ id, heading, surface, children }: SectionProps) {
  return (
    <section id={id} data-surface={surface} className="py-(--section)">
      <div className="wrap">
        <h2 className="mb-[clamp(28px,4vw,52px)] text-[clamp(34px,5vw,64px)]/[1.04] font-[750] tracking-[-0.02em] font-stretch-[118%]">
          {heading}
        </h2>
        {children}
      </div>
    </section>
  );
}
