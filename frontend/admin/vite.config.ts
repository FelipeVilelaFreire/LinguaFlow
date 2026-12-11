import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@linguaflow/shared-core": path.resolve(__dirname, "../packages/shared-core/src/index.ts"),
    },
  },
});
