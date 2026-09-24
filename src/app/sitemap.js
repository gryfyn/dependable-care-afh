import { nav } from "@/lib/content";
import { absoluteUrl } from "@/lib/site";

export default function sitemap() {
  return nav.map(([href]) => ({
    url: absoluteUrl(href),
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: href === "/" ? 1 : 0.8,
  }));
}
