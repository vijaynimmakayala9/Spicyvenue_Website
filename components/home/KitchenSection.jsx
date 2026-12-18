import {
  Container,
  SectionHeading,
  Photo,
  headingFont,
} from "@/components/ui/UI";
import { Reveal, Parallax } from "@/components/animations/Motion";
import { Steam, Leaf } from "@/components/svg/Decorations";
export default function KitchenSection() {
  return (
    <section className="relative overflow-hidden bg-[#FFF8EF] py-12 sm:py-16 lg:py-24">
      <Container className="grid items-center gap-8 md:grid-cols-[.9fr_1.1fr] lg:gap-12">
        <Reveal>
          <SectionHeading
            eyebrow="From kitchen to table"
            title={
              <>
                Every detail <span className="text-[#347A39]">matters.</span>
              </>
            }
            description="Think of a meal as a sequence of thoughtful choices: fresh ingredients, balanced flavours, careful preparation and beautiful presentation."
          />
          <div className="mt-7 grid grid-cols-2 gap-3">
            {[
              "Ingredient selection",
              "Preparation & cooking",
              "Menu coordination",
              "Present & serve",
            ].map((t, i) => (
              <div
                key={t}
                className="rounded-2xl border border-[#E9DED2] bg-white p-4"
              >
                <span
                  className={`${headingFont} text-3xl font-bold text-[#C92127]`}
                >
                  0{i + 1}
                </span>
                <p className="mt-1 text-sm font-bold">{t}</p>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal className="relative p-3">
          <div className="absolute inset-0 rounded-[32px] border border-[#F47B20]/50" />
          <Parallax className="aspect-[1.24] rounded-[24px]">
            <Photo
              className="h-full"
              src="/images/kitchen.webp"
              alt="Chef arranging fresh food in a kitchen"
            />
          </Parallax>
          <Leaf className="absolute -right-4 -bottom-7 w-24" />
          <Steam className="absolute -top-9 left-6 w-20" />
        </Reveal>
      </Container>
    </section>
  );
}
