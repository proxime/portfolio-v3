import { bindShortWords } from "@/lib/typography";
import { en } from "./en";
import { pl } from "./pl";
import type { Content, Lang } from "./types";

export { langPath } from "./lang";

// Metadata never wraps on the page, so it keeps its plain spaces.
const dictionaries: Record<Lang, Content> = { pl: { ...bindShortWords(pl), meta: pl.meta }, en };

export function getContent(lang: Lang): Content {
  return dictionaries[lang];
}
