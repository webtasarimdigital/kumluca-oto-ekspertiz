import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Dynobil Kumluca Oto Ekspertiz",
    short_name: "Kumluca Ekspertiz",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#f68220",
    lang: "tr",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
