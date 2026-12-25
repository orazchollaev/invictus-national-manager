import { defineConfig } from "vitest/config"
import vue from "@vitejs/plugin-vue"
import { fileURLToPath, URL } from "node:url"
import { readFileSync } from "node:fs"

const { version } = JSON.parse(readFileSync(new URL("./package.json", import.meta.url), "utf8"))

export default defineConfig({
  // Leave absolute URLs such as <img src="/logo.png"> (served from public/) alone:
  // as imports they resolve to file:///logo.png, which Node cannot load.
  plugins: [vue({ template: { transformAssetUrls: { includeAbsolute: false } } })],
  define: {
    __APP_VERSION__: JSON.stringify(version),
  },
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
      "@tests": fileURLToPath(new URL("./tests", import.meta.url)),
    },
  },
  test: {
    environment: "node",
    include: ["tests/**/*.test.ts"],
    // Several suites simulate the world for years (every nation, every match).
    // On a shared build machine (Vercel) with the pool running files in
    // parallel they take several times longer than locally, so they must fail
    // on assertions, never on the clock.
    testTimeout: 300000,
    hookTimeout: 300000,
  },
})
