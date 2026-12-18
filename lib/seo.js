import { site } from "@/data/site";
export function metadataFor(title, description, path = "/") {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | SpicyVenue`,
      description,
      url: path,
      siteName: site.name,
      type: "website",
      images: [{ url: "/images/thali.webp", alt: "A colourful Indian meal" }],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
