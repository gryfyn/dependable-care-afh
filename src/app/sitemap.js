import { nav } from "@/lib/content";
import { site } from "@/lib/site";

export default function sitemap() {
  return nav.map(([href]) => ({
    url: `${site.url}${href === "/" ? "" : href}`,
    changeFrequency: "monthly",
    priority: href === "/" ? 1 : 0.8,
  }));
}
