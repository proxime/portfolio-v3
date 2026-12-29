import type { ProjectItem } from "./types";

/**
 * Everything about a project that does not depend on the language: status badge, screenshots and links.
 * Kept in one place so the Polish and English versions cannot drift apart. Texts live in pl.ts and en.ts.
 *
 * - images: WebP files in /public/projects, ideally 16:10. The first is the card thumbnail;
 *   more than one turns the details dialog into a gallery. Drop a new PNG or JPEG into the folder
 *   and run `npm run screenshots` to convert it. Run it too after changing which image is first:
 *   the card uses a small copy from /public/projects/thumbs (a build makes missing ones by itself).
 * - codeUrl: leave out for private repositories.
 */
type ProjectMedia = Pick<
  ProjectItem,
  "status" | "images" | "demoUrl" | "codeUrl"
>;

export const projectMedia = {
  "nasze-dania": {
    status: "live",
    images: [
      "/projects/nasze-dania-v2.webp",
      "/projects/nasze-dania-v2-przepisy.webp",
      "/projects/nasze-dania-v2-przepis.webp",
    ],
    demoUrl: "https://naszedania.pl",
  },
  duelki: {
    status: "live",
    // Staged games with made-up players. The repository is private, hence no codeUrl.
    images: [
      "/projects/duelki.webp",
      "/projects/duelki-chinczyk.webp",
      "/projects/duelki-kalambury.webp",
      "/projects/duelki-tysiac.webp",
      "/projects/duelki-kameleon.webp",
      "/projects/duelki-slowosplot.webp",
      "/projects/duelki-poker.webp",
      "/projects/duelki-statki.webp",
      "/projects/duelki-panstwa-miasta.webp",
      "/projects/duelki-impostor.webp",
    ],
    demoUrl: "https://duelki.com",
  },
  "job-coast": {
    status: "live",
    // Taken on sample data with fictional companies; the job board in the extension shots is made up too.
    images: [
      "/projects/job-coast-contracts.webp",
      "/projects/job-coast-analyze.webp",
      "/projects/job-coast-extension.webp",
      "/projects/job-coast-extension-ready.webp",
      "/projects/job-coast-briefing.webp",
      "/projects/job-coast-contract.webp",
      "/projects/job-coast-profile.webp",
    ],
    demoUrl: "https://d1hrxgdy6fm27g.cloudfront.net",
    codeUrl: "https://github.com/proxime/ai-job-matcher",
  },
  "chess-outplay": {
    status: "live",
    images: [
      "/projects/chess-outplay.webp",
      "/projects/chess-outplay-setup.webp",
    ],
    demoUrl: "https://chess-outplay.vercel.app",
    codeUrl: "https://github.com/proxime/chess-outplay",
  },
  korepetycje: {
    status: "live",
    images: [
      "/projects/korepetycje-dzis.webp",
      "/projects/korepetycje-kalendarz.webp",
      "/projects/korepetycje-uczniowie.webp",
      "/projects/korepetycje-uczen.webp",
      "/projects/korepetycje-historia.webp",
      "/projects/korepetycje-zadania.webp",
    ],
    // Separate instance with sample data; the real one stays private.
    demoUrl: "https://korepetycje-demo.vercel.app",
  },
  "7ab": {
    status: "live",
    images: [
      "/projects/7ab.webp",
      "/projects/7ab-uslugi.webp",
      "/projects/7ab-realizacje.webp",
    ],
    demoUrl: "https://www.7ab.eu",
  },
  "kotor-remix": {
    status: "wip",
    images: [
      "/projects/kotor2-dantooine.webp",
      "/projects/kotor2-onderon.webp",
      "/projects/kotor2-nar-shaddaa.webp",
      "/projects/kotor2-telos.webp",
      "/projects/kotor2-ravager.webp",
    ],
  },
  "swtor-pl": {
    status: "wip",
  },
  budapp: {
    status: "wip",
    images: [
      "/projects/budapp-dashboard.webp",
      "/projects/budapp-zlecenia.webp",
      "/projects/budapp-zlecenie.webp",
      "/projects/budapp-wycena.webp",
      "/projects/budapp-kalkulatory.webp",
      "/projects/budapp-pracownicy.webp",
    ],
  },
} satisfies Record<string, ProjectMedia>;
