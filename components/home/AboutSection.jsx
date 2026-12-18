import { Container, SectionHeading, Photo, Button } from "@/components/ui/UI";
import { Reveal, Parallax } from "@/components/animations/Motion";
import { Leaf, Trail } from "@/components/svg/Decorations";
export default function AboutSection() {
  return (
    <section className="relative overflow-hidden bg-white py-12 sm:py-16 lg:py-24">
      <Container className="grid items-center gap-8 md:grid-cols-2 lg:gap-16">
        <Reveal className="relative pb-8 pr-8" from="left">
          <div className="absolute inset-2 rounded-[36px] border border-[#D9A86C]" />
          <Parallax className="relative aspect-[1.1] rounded-[30px]">
            <Photo
              src="/images/kitchen.webp"
              alt="Chef carefully preparing Indian food"
              className="h-full"
            />
          </Parallax>
          <div className="absolute bottom-0 right-0 w-[42%] rounded-[24px] border-4 border-white shadow-xl">
            <Photo
              src="/images/breakfast.webp"
              alt="Fresh South Indian breakfast"
              className="aspect-square rounded-[20px]"
            />
          </div>
          <Leaf className="absolute -top-6 -left-7 w-24" />
        </Reveal>
        <Reveal from="right">
          <SectionHeading
            eyebrow="The SpicyVenue story"
            title={
              <>
                Food with a{" "}
                <span className="text-[#347A39]">little more heart.</span>
              </>
            }
            description="We believe the best gatherings begin around a table. SpicyVenue brings together the warmth of regional Indian cuisine with a contemporary approach to food service."
          />
          <p className="mt-5 max-w-lg text-base leading-7 text-[#786B60]">
            Our vision is simple: thoughtful menus, beautiful presentation and
            food that makes people feel at home — whether it’s a weekday meal or
            a once-in-a-lifetime celebration.
          </p>
          <Trail className="my-4 w-28" />
          <Button href="/about">Our story</Button>
        </Reveal>
      </Container>
    </section>
  );
}
