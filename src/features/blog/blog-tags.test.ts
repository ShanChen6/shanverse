import assert from "node:assert/strict";
import test from "node:test";

import type { Post } from "@/types/post";
import { groupTagsByLetter, relatedTags, tagOptions } from "./blog-tags";

const post = (id: string, tags: string[]) => ({ id, tags } as unknown as Post);
const posts = [post("1", ["React", "Next.js"]), post("2", ["react", "TypeScript"]), post("3", ["Ăn uống", "2FA"])];

test("tag options count posts case-insensitively and drop unused tags", () => {
  const options = tagOptions([{ name: "Unused", slug: "unused" }], posts);
  assert.deepEqual(options.find((tag) => tag.name === "React")?.count, 2);
  assert.equal(options.some((tag) => tag.name === "Unused"), false);
});

test("tags group by folded first letter with symbols last", () => {
  const groups = groupTagsByLetter(tagOptions([], posts));
  assert.deepEqual(groups.map((group) => group.letter), ["A", "N", "R", "T", "#"]);
});

test("related tags are the ones sharing posts, most shared first", () => {
  assert.deepEqual(relatedTags("React", posts), ["Next.js", "TypeScript"]);
});
