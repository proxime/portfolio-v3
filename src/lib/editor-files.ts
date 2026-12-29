import { fullName, site } from "@/content/site";
import type { Lang } from "@/content/types";

export type Token = { text: string; kind?: "key" | "type" | "literal" | "string" | "comment" };
export type EditorLine = Token[];
export type EditorFile = { name: string; lines: EditorLine[] };

const plain = (text: string): Token => ({ text });
const key = (text: string): Token => ({ text, kind: "key" });
const type = (text: string): Token => ({ text, kind: "type" });
const literal = (text: string): Token => ({ text, kind: "literal" });
const string = (text: string): Token => ({ text: `'${text}'`, kind: "string" });
const property = (name: string, value: Token[]): EditorLine => [plain(`  ${name}: `), ...value, plain(",")];
const emptyLine: EditorLine = [];

type EditorContent = { role: string; stack: string[]; years: string; availability: string; location: string };

/** Contents of the two files in the hero editor, put together from the page copy. */
export function buildEditorFiles({
  role,
  stack,
  years,
  availability,
  location,
}: EditorContent): EditorFile[] {
  const languages: Lang[] = ["pl", "en"];
  return [
    {
      name: "developer.ts",
      lines: [
        [
          key("import type"),
          plain(" { "),
          type("Developer"),
          plain(" } "),
          key("from"),
          plain(" "),
          string("./types"),
          plain(";"),
        ],
        emptyLine,
        [key("const"), plain(" developer: "), type("Developer"), plain(" = {")],
        property("name", [string(fullName)]),
        property("role", [string(role)]),
        [plain("  stack: [")],
        ...stack.map((name) => [plain("    "), string(name), plain(",")]),
        [plain("  ],")],
        property("experience", [literal(years)]),
        [...property("available", [literal("true")]), { text: ` // ${availability}`, kind: "comment" }],
        [plain("};")],
        emptyLine,
        [key("export default"), plain(" developer;")],
      ],
    },
    {
      name: "contact.ts",
      lines: [
        [key("export const"), plain(" contact = {")],
        property("email", [string(site.email)]),
        property("phone", [string(site.phone)]),
        property("github", [string(site.github.replace("https://", ""))]),
        property("languages", [
          plain("["),
          ...languages.flatMap((code, i) => (i > 0 ? [plain(", "), string(code)] : [string(code)])),
          plain("]"),
        ]),
        property("location", [string(location)]),
        [plain("};")],
      ],
    },
  ];
}
