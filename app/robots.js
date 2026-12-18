import { site } from "@/data/site";
export default function robots() {
  const local = site.url.includes("localhost");
  return {
    rules: {
      userAgent: "*",
      allow: local ? undefined : "/",
      disallow: local ? "/" : undefined,
    },
    sitemap: new URL("/sitemap.xml", site.url).href,
  };
}
