/**
 * Script that runs while the browser parses the HTML, before the first paint.
 * In the browser React renders it as text/plain: it has already run, and React warns about live script tags.
 */
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
