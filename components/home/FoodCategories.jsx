import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { categories } from "@/data/site";
import { Container, Photo, SectionHeading } from "@/components/ui/UI";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Motion";
export default function FoodCategories() {
  return (
    <section className="py-12 sm:py-16 lg:py-24">
      <Container>
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-5">
            <SectionHeading
              eyebrow="A world of flavour"
              title={
                <>
                  What are you <span className="text-[#C92127]">craving?</span>
                </>
              }
              description="Discover familiar favourites and regional specialties made for your next meal."
            />
            <Link
              href="/menu"
              className="flex items-center gap-2 border-b border-[#C92127] pb-1 text-sm font-bold text-[#C92127]"
            >
              Full menu <ArrowUpRight size={16} />
            </Link>
          </div>
        </Reveal>
        <Stagger className="mt-7 grid grid-cols-2 gap-x-3 gap-y-6 min-[360px]:grid-cols-3 sm:mt-10 sm:gap-x-5 sm:gap-y-9 lg:grid-cols-6">
          {categories.map((c, i) => (
            <StaggerItem key={c.slug}>
              <Link
                href={`/menu/${c.slug}`}
                className="group block text-center"
              >
                <div
                  className={`relative mx-auto aspect-square max-w-[165px] rounded-full border p-1.5 sm:p-2 transition group-hover:scale-105 ${i % 2 ? "border-[#347A39]/35" : "border-[#F47B20]/60"}`}
                >
                  <Photo
                    src={c.image}
                    alt={c.name}
                    className="h-full rounded-full"
                    sizes="180px"
                  />
                  <span className="absolute bottom-0 right-0 grid h-7 w-7 place-items-center sm:h-9 sm:w-9 rounded-full border-2 border-white bg-[#C92127] text-white transition group-hover:bg-[#347A39]">
                    <ArrowUpRight size={16} />
                  </span>
                </div>
                <p className="mt-3 min-h-[2.5em] text-xs font-bold leading-snug sm:mt-4 sm:text-base">
                  {c.name}
                </p>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
