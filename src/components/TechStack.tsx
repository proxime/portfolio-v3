import Image from "next/image";
import type { Content, StackItem } from "@/content/types";
import { getTechIcon, monogram } from "@/lib/tech-icons";
import { Icon } from "./Icon";
import { Section } from "./Section";

/** Vector logo first, then a picture, then a Lucide stand-in, and a monogram as the last resort. */
function TechIcon({ item }: { item: StackItem }) {
  const logo = getTechIcon(item.slug);
  if (logo) {
    return (
      <svg viewBox="0 0 24 24" fill={logo.color} aria-hidden="true" className="size-6 shrink-0">
        <path d={logo.path} fillRule={logo.evenOdd ? "evenodd" : undefined} />
      </svg>
    );
  }
  if (item.image) {
    // Pictures keep their own colours, which are a little dark for the graphite background.
    return <Image src={item.image} alt="" width={24} height={24} className="size-6 shrink-0 brightness-160" />;
  }
  if (item.icon) return <Icon name={item.icon} className="size-6 shrink-0" />;
  return (
    <span aria-hidden="true" className="w-6 shrink-0 text-center text-sm">
      {monogram(item.name)}
    </span>
  );
}

export function TechStack({ stack }: { stack: Content["stack"] }) {
  return (
    <Section id="skills" heading={stack.heading} surface="deep">
      <dl className="divide-y divide-line border-y border-line">
        {stack.groups.map((group) => (
          <div key={group.label} className="grid gap-x-8 gap-y-1 py-4.5 wide:grid-cols-[240px_1fr]">
            <dt className="pt-0.75 text-muted">{group.label}</dt>
            <dd>
              <ul className="flex flex-wrap gap-x-8.5 gap-y-3.5 text-[clamp(18px,1.6vw,21px)]/[1.4] font-semibold">
                {group.items.map((item) => (
                  <li key={item.name} className="flex items-center gap-3">
                    <TechIcon item={item} />
                    {item.name}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
