import { defineConfig } from "astro/config";

import starlight from "@astrojs/starlight";

export default defineConfig({
  site: "https://densecheck.github.io",
  output: "static",
  integrations: [starlight({
    title: "DenseCheck",
    lastUpdated: true,
    sidebar: [
      {
        
        label: "Start Here",
        items: [
          { label: "Getting Started", link: "getting-started" },
        ],
      },
      {
        label: "Guides",
        items: [
          { label: "F# Examples", link: "/docs/fsharp-examples" },
          // { text: "TypeScript Examples", link: "/docs/typescript-examples" },
        ],
      },
    ]
  })],
});