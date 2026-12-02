import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Juanjo Villa",
    short_name: "Juanjo Villa",
    description: "Private tropical villa in Sanur, Bali.",
    start_url: "/en",
    display: "browser",
    background_color: "#F3EEE8",
    theme_color: "#3B2F28",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
