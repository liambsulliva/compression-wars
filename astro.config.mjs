// @ts-check
import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import { imagetools } from "vite-imagetools";

// https://astro.build/config
export default defineConfig({
  site: "https://liambsulliva.github.io",
  base: "/compression-wars",
  integrations: [tailwind()],
  output: "static",
  vite: {
    plugins: [imagetools()],
  },
});
