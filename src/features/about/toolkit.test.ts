import assert from "node:assert/strict";
import test from "node:test";

import { buildToolkit } from "./toolkit";

test("the toolkit merges spellings, orders by use and groups by kind", () => {
  const toolkit = buildToolkit([
    ["NextJS", "React", "Vercel"],
    ["Next.js", "react", "Some New Tool"],
    ["React", "Tailwind CSS", "React"],
  ]);
  assert.deepEqual(toolkit, [
    { key: "frontend", items: ["React", "Next.js", "Tailwind CSS"] },
    { key: "tools", items: ["Vercel"] },
    { key: "other", items: ["Some New Tool"] },
  ]);
});

test("no projects means an empty toolkit", () => {
  assert.deepEqual(buildToolkit([]), []);
});
