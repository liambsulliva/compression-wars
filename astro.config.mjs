// @ts-check
import { defineConfig } from "astro/config";
import { imagetools } from "vite-imagetools";

// https://astro.build/config
export default defineConfig({
  compressHTML: true,
  site: "https://liambsulliva.github.io",
  base: "/compression-wars",
  output: "static",
  vite: {
    plugins: [imagetools()],
  },
});
