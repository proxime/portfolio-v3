import { site } from "@/content/site";
import type { Content } from "@/content/types";
import { buildEditorFiles } from "@/lib/editor-files";
import { CodeEditor } from "./CodeEditor";

type HeroProps = { hero: Content["hero"]; ui: Content["ui"]; stack: string[]; years: string };

const linkClass =
  "inline-flex min-h-11 items-center font-semibold underline decoration-1 underline-offset-5 hover:decoration-3";

export function Hero({ hero, ui, stack, years }: HeroProps) {
  const files = buildEditorFiles({
    role: hero.role,
    stack,
    years,
    availability: hero.availability,
    location: hero.location,
  });

  return (
    // A container, so that 100cqw below is the page width without the scrollbar.
    <section id="top" className="@container">
      <div className="flex min-h-[min(calc(100svh-68px),780px)] flex-col wide:grid wide:grid-cols-[1.15fr_1fr]">
        {/* The text lines up with .wrap while the editor runs to the right edge of the window. */}
        <div className="grid content-center gap-6 px-(--gutter) py-[clamp(28px,5vw,64px)] wide:pl-[max(var(--gutter),calc((100cqw-1280px)/2+var(--gutter)))]">
          <h1 className="text-[clamp(44px,5.6vw,84px)]/none font-extrabold tracking-[-0.02em] wrap-anywhere font-stretch-[108%]">
            {site.firstName}
            <br />
            {site.lastName}
          </h1>
          <p className="justify-self-start bg-accent px-2.5 py-1 text-[19px]/[1.4] font-bold text-on-accent">
            {hero.role}
          </p>
          <p className="max-w-[32ch] text-[clamp(21px,2.3vw,30px)]/[1.35] text-pretty">{hero.value}</p>

          <div className="mt-3 flex flex-wrap items-center gap-x-6.5 gap-y-3.5">
            <a href="#about" className="btn w-full xs:w-auto">
              {hero.ctaPrimary}
            </a>
            {site.cvPath && (
              <a href={site.cvPath} download className={linkClass}>
                {hero.ctaCv}
              </a>
            )}
            <a href={site.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
              GitHub
            </a>
            {site.linkedin && (
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>
                LinkedIn
              </a>
            )}
          </div>
        </div>

        <CodeEditor files={files} ui={ui} />
      </div>
    </section>
  );
}
