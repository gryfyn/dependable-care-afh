import { site } from "@/lib/site";
import { description } from "@/lib/seo";

export default function manifest() {
  return {
    name: site.name,
    short_name: site.name,
    description,
    start_url: "/",
    display: "standalone",
    theme_color: "#0f3340",
    background_color: "#edf2f0",
    icons: [
      { src: "/icon.png", sizes: "256x256", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
