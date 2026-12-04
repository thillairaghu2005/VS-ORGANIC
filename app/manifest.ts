import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "VS Organic",
    short_name: "VS Organic",
    description: "Traditional wood-pressed oils and organic essentials.",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#FAF7F2",
  };
}
