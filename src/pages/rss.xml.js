import rss from "@astrojs/rss";
import { posts } from "../lib/posts";

export async function GET(context) {
  const list = await posts();
  return rss({
    title: "Venastine Research",
    description: "Notes from Venastine Research: what we build, what breaks when we test it, and what we learn.",
    site: context.site,
    items: list.map((p) => ({ title: p.data.title, description: p.data.description, pubDate: p.data.date, link: `/blog/${p.id}/` })),
    customData: "<language>en</language>",
  });
}
