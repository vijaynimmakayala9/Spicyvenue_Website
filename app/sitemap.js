import { site, services, categories } from "@/data/site";
export default function sitemap() {
  return [
    "/",
    "/about",
    "/menu",
    "/catering",
    "/gallery",
    "/faqs",
    "/contact",
    "/get-quote",
    "/privacy-policy",
    "/terms-and-conditions",
    ...services.map((s) => "/catering/" + s.slug),
    ...categories.map((c) => "/menu/" + c.slug),
  ].map((path) => ({
    url: new URL(path, site.url).href,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
