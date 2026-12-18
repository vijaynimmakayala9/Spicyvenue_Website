import { Container, Button, headingFont } from "@/components/ui/UI";
import { Chilli, Leaf, Trail } from "@/components/svg/Decorations";
import { Reveal } from "@/components/animations/Motion";
export default function FinalCTA() {
  return (
    <section className="py-10 sm:pb-20">
      <Container>
        <div className="relative isolate overflow-hidden rounded-[25px] bg-gradient-to-br sm:rounded-[34px] from-[#A61920] via-[#C92127] to-[#E96B24] px-5 py-11 text-center text-white sm:px-12 sm:py-20">
          <div className="pointer-events-none absolute inset-3 rounded-[26px] border border-white/30" />
          <Chilli className="absolute -left-8 top-10 w-20 opacity-40 sm:left-4 sm:w-44 sm:opacity-70" />
          <Leaf className="absolute -right-6 bottom-0 w-24 opacity-40 sm:right-4 sm:w-56 sm:opacity-80" />
          <Trail className="absolute bottom-0 left-0 w-52 opacity-60" />
          <Reveal>
            <h2
              className={`${headingFont} relative mx-auto max-w-3xl text-[clamp(2.5rem,6vw,5.7rem)] font-bold leading-[.92]`}
            >
              Let’s make your next gathering delicious.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-white/90">
              Share your occasion, menu preferences and guest count. Let’s bring
              the right flavours to your table.
            </p>
            <div className="mt-7 flex justify-center">
              <Button
                href="/get-quote"
                className="!bg-white !text-[#C92127] hover:!bg-[#FFF0DD]"
              >
                Get a catering quote
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
