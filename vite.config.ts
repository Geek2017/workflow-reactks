// variants/workflow-only/vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

export default defineConfig(() => {
  return {
    base: "/",
    server: {
      host: "127.0.0.1",
      port: 8102,
      strictPort: true
    },
    plugins: [react()],
    resolve: {
      alias: {
        "@": resolve(__dirname, "./src")
      }
    }
  };
});