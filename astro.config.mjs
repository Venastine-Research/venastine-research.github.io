// @ts-check
import { defineConfig } from "astro/config";

// Org Pages site: served from the root of venastine-research.github.io.
export default defineConfig({
  site: "https://venastine-research.github.io",
  trailingSlash: "ignore",
  build: { inlineStylesheets: "never" },
  // Prism marks code up with classes, which the site's Content-Security-Policy allows;
  // Astro's default highlighter writes inline styles, which it would block.
  markdown: { syntaxHighlight: "prism" },
});
