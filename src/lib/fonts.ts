import { Archivo, JetBrains_Mono } from "next/font/google";

// next/font options must be literals, so the subsets are repeated instead of shared.
// "latin-ext" carries the Polish diacritics.

/** Variable font: weight and, through the "wdth" axis, the wide headings (font-stretch). */
export const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  display: "swap",
  variable: "--font-archivo",
});

/** Only used in the hero code editor. */
export const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  display: "swap",
  variable: "--font-jetbrains-mono",
});

export const fontVariables = `${archivo.variable} ${jetBrainsMono.variable}`;
