import type { Post } from "@/types/post";
import { buildBlogFilterOptions, type BlogFilterOption } from "@/features/blog/blog-search";
import { normalizeSearchText } from "@/features/search/search-text";

/** Every tag used by a post, with its post count, most used first. */
export function tagOptions(records: Array<{ name: string; slug: string }>, posts: Post[]): BlogFilterOption[] {
  return buildBlogFilterOptions(
    records,
    posts.flatMap((post) => post.tags),
    (name) => posts.filter((post) => post.tags.some((tag) => normalizeSearchText(tag) === normalizeSearchText(name))).length,
  ).filter((option) => option.count > 0);
}

/** Tags grouped by first letter (accents folded, digits and symbols under "#"), A to Z. */
export function groupTagsByLetter(tags: BlogFilterOption[]): Array<{ letter: string; tags: BlogFilterOption[] }> {
  const groups = new Map<string, BlogFilterOption[]>();
  for (const tag of [...tags].sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" }))) {
    const first = normalizeSearchText(tag.name).charAt(0).toUpperCase();
    const letter = /[A-Z]/.test(first) ? first : "#";
    groups.set(letter, [...(groups.get(letter) ?? []), tag]);
  }
  return [...groups.entries()]
    .sort(([a], [b]) => (a === "#" ? 1 : b === "#" ? -1 : a.localeCompare(b)))
    .map(([letter, items]) => ({ letter, tags: items }));
}

/** Tags that most often appear together with `tag`, most shared posts first. */
export function relatedTags(tag: string, posts: Post[], limit = 8): string[] {
  const key = normalizeSearchText(tag);
  const counts = new Map<string, { name: string; count: number }>();
  for (const post of posts) {
    if (!post.tags.some((value) => normalizeSearchText(value) === key)) continue;
    for (const other of post.tags) {
      const otherKey = normalizeSearchText(other);
      if (otherKey === key) continue;
      const entry = counts.get(otherKey) ?? { name: other.trim(), count: 0 };
      entry.count += 1;
      counts.set(otherKey, entry);
    }
  }
  return [...counts.values()].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name)).slice(0, limit).map((entry) => entry.name);
}
