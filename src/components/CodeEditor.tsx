"use client";

import { useEffect, useRef, useState } from "react";
import type { UiCopy } from "@/content/types";
import type { EditorFile } from "@/lib/editor-files";
import { InlineScript } from "./InlineScript";

const TYPE_MS = 2200;
const TYPED_KEY = "editor-typed";

/** Position of the typing animation: the line being typed and how many of its characters are visible. */
type Typing = { row: number; col: number };

/** Runs before the first paint, so a visitor who has already seen the typing gets the finished file. */
const skipTypingScript = `try{if(sessionStorage.getItem("${TYPED_KEY}"))document.documentElement.dataset.editorTyped=""}catch{}`;

function rememberTyped() {
  try {
    sessionStorage.setItem(TYPED_KEY, "1");
  } catch {
    // Storage can be blocked; the animation then simply plays again on the next page load.
  }
}

/**
 * A small working editor: tabs switch files, a click moves the caret. The first file types itself once
 * per visit, as soon as a quarter of the editor is visible. A click anywhere shows it finished.
 */
export function CodeEditor({ files, ui }: { files: EditorFile[]; ui: UiCopy }) {
  const editorRef = useRef<HTMLDivElement>(null);
  const [fileIndex, setFileIndex] = useState(0);
  const [selectedLine, setSelectedLine] = useState(files[0].lines.length);
  const [typing, setTyping] = useState<Typing | null>({ row: 0, col: 0 });

  const file = files[fileIndex];
  const currentLine = typing ? typing.row + 1 : selectedLine;
  const finish = () => setTyping(null);

  useEffect(() => {
    const editor = editorRef.current;
    if (!editor) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches || document.documentElement.dataset.editorTyped !== undefined) {
      const timer = setTimeout(finish);
      return () => clearTimeout(timer);
    }

    // Two extra steps per line make a short pause at its end.
    const steps = files[0].lines.map((line) => line.reduce((sum, token) => sum + token.text.length, 2));
    const total = steps.reduce((sum, count) => sum + count, 0);
    let frame = 0;
    let start = 0;

    const tick = (now: number) => {
      start ||= now;
      let col = Math.floor(((now - start) / TYPE_MS) * total);
      let row = 0;
      while (row < steps.length && col >= steps[row]) {
        col -= steps[row];
        row += 1;
      }
      if (row === steps.length) {
        finish();
        return;
      }
      // Stays null once the visitor has skipped the animation.
      setTyping((current) => current && { row, col });
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        rememberTyped();
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.25 },
    );
    observer.observe(editor);
    reduceMotion.addEventListener("change", finish);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      reduceMotion.removeEventListener("change", finish);
    };
  }, [files]);

  return (
    <div ref={editorRef} data-surface="deep" className="editor" onClick={finish}>
      <InlineScript html={skipTypingScript} />
      <div role="group" aria-label={ui.editorFiles} className="editor-tabs">
        {files.map(({ name, lines }, i) => (
          <button
            key={name}
            type="button"
            aria-pressed={i === fileIndex}
            onClick={() => {
              setFileIndex(i);
              setSelectedLine(lines.length);
            }}
          >
            <span aria-hidden="true" className="text-xs text-(--syntax-key)">
              TS
            </span>
            {name}
          </button>
        ))}
      </div>

      <pre tabIndex={0} aria-label={file.name} className="editor-code">
        <code>
          {file.lines.map((line, i) => {
            const isCurrent = i + 1 === currentLine;
            const isTyping = typing?.row === i;
            const isLater = typing !== null && i > typing.row;
            return (
              <span
                key={`${file.name}-${i}`}
                onClick={() => setSelectedLine(i + 1)}
                className={`editor-line ${isCurrent ? "is-current" : ""} ${isLater ? "is-later" : ""}`}
              >
                <span aria-hidden="true" className="editor-number">
                  {i + 1}
                </span>
                <span
                  className={`editor-text ${isTyping ? "is-typing" : ""}`}
                  // The font is monospaced, so 1ch is exactly one character.
                  style={isTyping ? { width: `${typing.col}ch` } : undefined}
                >
                  {line.map((token, j) => (
                    <span key={j} className={token.kind && `syntax-${token.kind}`}>
                      {token.text}
                    </span>
                  ))}
                  {"\n"}
                </span>
                {isCurrent && (
                  <span aria-hidden="true" className={`editor-caret ${typing ? "is-typing" : ""}`} />
                )}
              </span>
            );
          })}
        </code>
      </pre>

      <div aria-hidden="true" className="flex gap-6 bg-accent px-4 py-1.5 text-[13px] text-on-accent">
        <span className="mr-auto">main</span>
        <span>
          {ui.editorLine} {currentLine}
        </span>
        <span>UTF-8</span>
        <span>TypeScript</span>
      </div>
    </div>
  );
}
