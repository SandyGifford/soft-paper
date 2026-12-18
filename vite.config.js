import { defineConfig } from "vite";

export default defineConfig({
  build: {
    lib: {
      entry: "src/index.ts",
      formats: ["es"],
      fileName: "index",
      cssFileName: "soft-paper",
    },
    rollupOptions: {
      external: ["@mantine/core", "@mantine/hooks", "react", "react-dom", "react/jsx-runtime"],
    },
  },
});
