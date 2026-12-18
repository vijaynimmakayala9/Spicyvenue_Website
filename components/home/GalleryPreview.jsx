import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { gallery } from "@/data/site";
import { Container, Photo, SectionHeading, Button } from "@/components/ui/UI";
import { Reveal } from "@/components/animations/Motion";
export default function GalleryPreview() {
  return (
    <section className="py-12 sm:py-16 lg:py-24">
      <Container>
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-5">
            <SectionHeading
              eyebrow="Visual inspiration"
              title={
                <>
                  Good food looks{" "}
                  <span className="text-[#C92127]">this good.</span>
                </>
              }
              description="Explore food and gathering ideas for your next SpicyVenue experience."
            />
            <Button href="/gallery" variant="outline">
              Explore gallery
            </Button>
          </div>
        </Reveal>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">
          <Link
            href="/gallery"
            className="group relative col-span-2 row-span-2 overflow-hidden rounded-[24px]"
          >
            <Photo
              src={gallery[0].image}
              alt={gallery[0].title}
              className="aspect-square"
            />
            <span className="absolute bottom-4 right-4 grid h-11 w-11 place-items-center rounded-full bg-white text-[#C92127]">
              <ArrowUpRight size={20} />
            </span>
          </Link>
          {gallery.slice(1, 5).map((g) => (
            <Link
              key={g.title}
              href="/gallery"
              className="group overflow-hidden rounded-[18px]"
            >
              <Photo
                src={g.image}
                alt={g.title}
                className="aspect-square"
                sizes="25vw"
              />
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
