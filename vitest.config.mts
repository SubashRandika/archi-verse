import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  resolve: {
    // Resolves the `@/*` alias from tsconfig.json natively (no plugin needed).
    tsconfigPaths: true,
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./vitest.setup.ts"],
    include: ["src/**/*.test.{ts,tsx}", "scripts/**/*.test.mjs"],
    css: false,
    restoreMocks: true,
    // Under load, tests that open menus with user-event run ten times slower than usual (the
    // scenario-menu test: 0.8 s alone, 9.5 s beside an e2e run). 5 s, the default, isn't enough.
    testTimeout: 15_000,
  },
});
