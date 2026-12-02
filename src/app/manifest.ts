import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Juanjo Villa",
    short_name: "Juanjo Villa",
    description: "Private tropical villa in Sanur, Bali.",
    start_url: "/en",
    display: "browser",
    background_color: "#F6F3EC",
    theme_color: "#263D32",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
