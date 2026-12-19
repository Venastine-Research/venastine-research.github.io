// @ts-check
import { defineConfig } from "astro/config";

// Org Pages site: served from the root of venastine-research.github.io.
export default defineConfig({
  site: "https://venastine-research.github.io",
  trailingSlash: "ignore",
  build: { inlineStylesheets: "never" },
});
