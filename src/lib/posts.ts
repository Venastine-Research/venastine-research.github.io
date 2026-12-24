import { getCollection, type CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"blog">;

// Drafts show in `npm run dev`, and in any build run with SHOW_DRAFTS=1. Never on the live site.
const showDrafts = import.meta.env.DEV || process.env.SHOW_DRAFTS === "1";

export async function posts(): Promise<Post[]> {
  const all = await getCollection("blog", ({ data }) => showDrafts || !data.draft);
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export const readingMinutes = (post: Post) => Math.max(1, Math.round((post.body ?? "").split(/\s+/).filter(Boolean).length / 220));

export const fmtDate = (d: Date) => d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
