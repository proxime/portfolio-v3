import {
  ArrowLeftRight,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Code,
  type LucideIcon,
  ShieldCheck,
  X,
} from "lucide-react";
import type { ReactNode } from "react";

/** Interface icons come from Lucide. Content refers to them by these names. */
const lucideIcons = {
  calendar: Calendar,
  check: Check,
  chevronLeft: ChevronLeft,
  chevronRight: ChevronRight,
  close: X,
  code: Code,
  // Stand-ins in the tech stack for things that have no logo of their own.
  arrowLeftRight: ArrowLeftRight,
  shieldCheck: ShieldCheck,
} satisfies Record<string, LucideIcon>;

/** Lucide no longer ships brand icons, so these two are drawn here in the same stroke style. */
const brandIcons = {
  github: (
    <path d="M9 19c-4 1.5-4-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.3 4.3 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.5 11.5 0 0 0-6 0C6.3 2.3 5.3 2.6 5.3 2.6a4.3 4.3 0 0 0-.1 3.2A4.6 4.6 0 0 0 3.9 9c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
  ),
  linkedin: <path d="M3 3h18v18H3zM7 10v7M7 7v.01M11 17v-7M11 13a2 2 0 0 1 5 0v4" />,
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof lucideIcons | keyof typeof brandIcons;

type IconProps = { name: IconName; className?: string; strokeWidth?: number };

/** Line icon in the current text colour, with the square ends that match the rest of the page. */
export function Icon({ name, className = "size-5", strokeWidth = 1.8 }: IconProps) {
  const line = {
    className,
    strokeWidth,
    strokeLinecap: "butt",
    strokeLinejoin: "miter",
    "aria-hidden": true,
  } as const;
  if (name === "github" || name === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...line}>
        {brandIcons[name]}
      </svg>
    );
  }
  const Lucide = lucideIcons[name];
  return <Lucide {...line} />;
}
