import { defineConfig } from "vitest/config";

export default defineConfig({
  esbuild: {
    target: "esnext",
  },
  test: {
    environment: "node",
    globals: true,
    setupFiles: ["./src/__tests__/setup.ts"],
    include: ["src/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}"],
    exclude: ["node_modules", "dist", ".git", ".cache"],
    coverage: {
      provider: "v8",
      reporter: ["text", "json", "html", "lcov"],
      exclude: [
        "node_modules/",
        "src/__tests__/",
        "src/__mocks__/**",
        "**/*.d.ts",
        "**/*.config.*",
        "dist/",
      ],
    },
  },
});
