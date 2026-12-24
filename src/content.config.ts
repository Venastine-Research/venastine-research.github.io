import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Blog posts: one Markdown file per post in src/content/blog/.
// Files whose names start with "_" are ignored (use them for templates and notes).
const blog = defineCollection({
  loader: glob({ pattern: "**/[^_]*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    author: z.string().default("Yahya Hammad"),
    tags: z.array(z.string()).default([]),
    // Drafts never appear on the live site; `npm run dev` and preview builds show them.
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
