import { defineConfig } from "astro/config";
export default defineConfig({
  site: "https://booklark.app",
  build: { inlineStylesheets: "always" },
  image: { responsiveStyles: true },
  prefetch: { prefetchAll: true },
});
