import type { Content } from "@/content/types";
import { Section } from "./Section";

export function About({ about }: { about: Content["about"] }) {
  return (
    <Section id="about" heading={about.heading}>
      <div className="grid gap-x-[clamp(32px,6vw,96px)] gap-y-8 wide:grid-cols-[1.35fr_1fr]">
        <p className="text-[clamp(20px,2vw,25px)]/[1.45] text-pretty">{about.bio[0]}</p>
        <div>
          <p className="text-muted">{about.bio[1]}</p>
          <ul className="mt-7 divide-y divide-line border-y border-line">
            {about.facts.map((fact) => (
              <li key={fact.label} className="py-3">
                <strong className="font-[750]">{fact.value}</strong> {fact.label}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <h3 className="mt-[clamp(48px,6vw,80px)] mb-6 text-2xl font-bold">{about.competenciesHeading}</h3>
      <div className="grid gap-x-[clamp(28px,4vw,56px)] gap-y-7 wide:grid-cols-3">
        {about.competencies.map((item) => (
          <div key={item.id}>
            <h4 className="mb-1 text-lg/[1.35] font-bold">{item.title}</h4>
            <p className="text-pretty text-muted">{item.desc}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
