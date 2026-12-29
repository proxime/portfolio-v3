import { cacheLife } from "next/cache";
import { fullName, site } from "@/content/site";
import type { NavCopy, UiCopy } from "@/content/types";
import { Icon } from "./Icon";

/** Reading the clock is not allowed in a prerendered shell, so the year is a cached value refreshed daily. */
async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export function Footer({ nav, ui }: { nav: NavCopy; ui: UiCopy }) {
  const profiles = [
    { icon: "github", label: "GitHub", href: site.github },
    { icon: "linkedin", label: "LinkedIn", href: site.linkedin },
  ] as const;

  return (
    <footer data-surface="deep" className="text-base">
      <div className="wrap">
        <div className="grid justify-items-center gap-7 border-t border-line pt-12 pb-9 text-center wide:grid-cols-[1fr_auto_1fr] wide:items-center wide:gap-x-6 wide:gap-y-11">
          <a
            href="#top"
            className="link-plain text-lg/[1.1] font-[750] font-stretch-[112%] wide:justify-self-start wide:text-left"
          >
            {site.firstName}
            <br />
            {site.lastName}
          </a>
          <nav aria-label={ui.footerNav} className="flex flex-wrap justify-center gap-x-7 gap-y-2.5">
            {(["about", "experience", "skills", "projects", "contact"] as const).map((id) => (
              <a key={id} href={`#${id}`} className="link-plain py-1">
                {nav[id]}
              </a>
            ))}
          </nav>
          <div className="flex gap-2 wide:-mr-2.75 wide:justify-self-end">
            {profiles.map(
              ({ icon, label, href }) =>
                href && (
                  <a
                    key={icon}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid size-11 place-items-center hover:bg-accent hover:text-on-accent"
                  >
                    <Icon name={icon} className="size-5.5" />
                  </a>
                ),
            )}
          </div>
          <p className="text-[15px] text-muted wide:col-span-full">
            © <CurrentYear /> {fullName}
          </p>
        </div>
      </div>
    </footer>
  );
}
