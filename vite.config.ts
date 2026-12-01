import type { ViteUserConfig } from "vitest/config";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default {
  fmt: {
    ignorePatterns: ["src/routeTree.gen.ts"],
  },
  server: {
    port: 3000,
  },
  resolve: {
    tsconfigPaths: true,
  },
  plugins: [tanstackStart(), react(), tailwindcss()],
  test: {
    exclude: ["e2e/**", "node_modules/**"],
  },
} satisfies ViteUserConfig & { fmt: { ignorePatterns: string[] } };
