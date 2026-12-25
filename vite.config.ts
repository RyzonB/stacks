import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  base: "/stacks/",
  plugins: [react()],
  test: {
    // jsdom is a pretend browser for the tests
    environment: "jsdom",
    setupFiles: "./src/test/setup.ts",
  },
});