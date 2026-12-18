import { PageHero } from "@/components/ui/UI";
import Gallery from "@/components/gallery/Gallery";
import FinalCTA from "@/components/home/FinalCTA";
import { metadataFor } from "@/lib/seo";
export const metadata = metadataFor(
  "Food & Event Gallery",
  "Explore visual inspiration for Indian meals, corporate catering and celebrations.",
  "/gallery",
);
export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Food & event gallery"
        title={
          <>
            A feast for <span className="text-[#C92127]">the eyes.</span>
          </>
        }
        description="Browse our creative food and event imagery to find inspiration for your own gathering."
        image="/images/wedding.webp"
      />
      <Gallery />
      <FinalCTA />
    </>
  );
}
