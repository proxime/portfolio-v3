"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { langPath } from "@/content/lang";
import { fullName, site } from "@/content/site";
import type { Lang, NavCopy, UiCopy } from "@/content/types";
import type { Surface } from "./Section";

/** The section directly under the header: which one it is and which surface it has. */
type SectionBelow = { id: string; surface?: Surface };

const languages: Lang[] = ["pl", "en"];
const langClass = "grid min-h-11 min-w-11 place-items-center px-2";

export function Nav({ nav, ui, lang }: { nav: NavCopy; ui: UiCopy; lang: Lang }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [below, setBelow] = useState<SectionBelow>({ id: "top" });

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section[id]"));
    let frame = 0;

    const update = () => {
      frame = 0;
      const section = sections.find((element) => element.getBoundingClientRect().bottom > 68);
      if (!section) return;
      const { id } = section;
      const surface = section.dataset.surface as Surface | undefined;
      setBelow((current) => (current.id === id ? current : { id, surface }));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const links = (["about", "experience", "skills", "projects", "contact"] as const).map((id) => ({
    id,
    label: nav[id],
  }));

  return (
    <header
      // The header takes over the colours of the section it covers.
      data-surface={below.surface}
      className="sticky top-0 z-20 bg-paper text-ink transition-colors duration-300"
    >
      <div className="wrap flex min-h-15 items-center gap-2 nav:min-h-17 nav:gap-7">
        <a href="#top" onClick={closeMenu} className="mr-auto font-bold whitespace-nowrap">
          {fullName}
        </a>

        <nav aria-label={ui.mainNav} className="hidden gap-7 nav:flex">
          {links.map(({ id, label }) => (
            <a key={id} href={`#${id}`} className="link-plain">
              {label}
            </a>
          ))}
        </nav>
        {site.cvPath && (
          <a href={site.cvPath} download className="link hidden nav:block">
            {nav.cv}
          </a>
        )}

        <div role="group" aria-label={ui.language} className="flex">
          {languages.map((code) =>
            code === lang ? (
              <span
                key={code}
                aria-current="true"
                className={`${langClass} font-bold underline decoration-3 underline-offset-6`}
              >
                {code.toUpperCase()}
              </span>
            ) : (
              <Link
                key={code}
                // Switching language keeps the visitor in the section they were reading.
                href={langPath[code] + (below.id === "top" ? "" : `#${below.id}`)}
                hrefLang={code}
                aria-label={ui.otherLanguage}
                className={`${langClass} text-muted hover:text-ink`}
              >
                {code.toUpperCase()}
              </Link>
            ),
          )}
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="min-h-11 min-w-11 px-2 font-semibold nav:hidden"
        >
          {menuOpen ? ui.close : ui.menu}
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label={ui.mainNav}
        hidden={!menuOpen}
        // Laid over the page instead of pushing it down, so opening it never moves what is being read.
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-60px)] overflow-y-auto border-b border-line bg-inherit px-(--gutter) pt-1 pb-5 nav:hidden"
      >
        {links.map(({ id, label }) => (
          <a key={id} href={`#${id}`} onClick={closeMenu} className="block py-3 text-xl font-semibold">
            {label}
          </a>
        ))}
        {site.cvPath && (
          <a href={site.cvPath} download onClick={closeMenu} className="block py-3 text-xl font-semibold">
            {nav.cv}
          </a>
        )}
      </nav>
    </header>
  );
}
