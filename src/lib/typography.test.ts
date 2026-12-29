import assert from "node:assert/strict";
import { test } from "node:test";
import { bindShortWords } from "./typography.ts";

test("binds one-letter words to the next word", () => {
  assert.equal(
    bindShortWords("React i Next.js, razem z backendem"),
    "React i\u00a0Next.js, razem z\u00a0backendem",
  );
});

test("binds consecutive one-letter words and capitals at the start", () => {
  assert.equal(bindShortWords("W domu, a w pracy"), "W\u00a0domu, a\u00a0w\u00a0pracy");
});

test("leaves longer words, paths and other values alone", () => {
  assert.equal(bindShortWords("Praca na etacie"), "Praca na etacie");
  assert.equal(bindShortWords("/projects/7ab.webp"), "/projects/7ab.webp");
  assert.equal(bindShortWords(undefined), undefined);
});

test("walks through nested content", () => {
  assert.deepEqual(bindShortWords({ items: [{ title: "Dane i API" }], count: 2 }), {
    items: [{ title: "Dane i\u00a0API" }],
    count: 2,
  });
});
