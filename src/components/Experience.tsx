import type { Content, ExperienceItem } from "@/content/types";
import { ExperienceTimeline } from "./ExperienceTimeline";
import { Section } from "./Section";
import { TechList } from "./TechList";

function JobBody({ job, technologies }: { job: ExperienceItem; technologies: string }) {
  return (
    <>
      <p className="max-w-[64ch] text-pretty">{job.desc}</p>
      <ul className="mt-4 max-w-[64ch] list-disc pl-5 text-muted">
        {job.points.map((point) => (
          <li key={point} className="py-1.25 pl-1 text-pretty">
            {point}
          </li>
        ))}
      </ul>
      <div className="mt-6.5 wide:mt-7 wide:border-t wide:border-line wide:pt-6">
        <TechList heading={technologies} items={job.tags} />
      </div>
    </>
  );
}

export function Experience({ experience, ui }: { experience: Content["experience"]; ui: Content["ui"] }) {
  const { heading, items } = experience;
  return (
    <Section id="experience" heading={heading} surface="soft">
      {/* From 900px: a timeline that picks one job. Below: every job open, one under another. */}
      <ExperienceTimeline
        label={heading}
        items={items}
        bodies={items.map((job) => (
          <JobBody key={job.title} job={job} technologies={ui.technologies} />
        ))}
      />

      <div className="divide-y divide-line border-y border-line wide:hidden">
        {items.map((job) => (
          <article key={job.title} className="py-8">
            <p className="font-semibold tabular-nums">{job.period}</p>
            <p className="text-muted">{job.role}</p>
            <h3 className="mt-2 text-2xl/[1.25] font-bold">{job.title}</h3>
            <p className="mb-4 text-lg">{job.employer}</p>
            <JobBody job={job} technologies={ui.technologies} />
          </article>
        ))}
      </div>
    </Section>
  );
}
