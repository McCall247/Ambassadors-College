// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, nitro (build-only using cloudflare as a default target),
//      componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//      error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  // This is a marketing website, so publish prerendered static HTML instead of
  // relying on a live app/server route to answer page requests.
  nitro: {
    preset: "netlify",
    static: true,
    prerender: {
      crawlLinks: true,
      failOnError: true,
      routes: [
        "/",
        "/about",
        "/academics",
        "/admissions",
        "/student-life",
        "/blog",
        "/blog/inter-house-sports-2026",
        "/blog/speech-and-prize-giving",
        "/blog/assessment-day-guide",
        "/blog/customised-notebook-programme",
        "/blog/open-day-reflections",
        "/blog/cms-template",
        "/contact",
      ],
    },
    output: {
      dir: "dist",
      publicDir: "dist",
      serverDir: "dist/server",
    },
  } as any,
});
