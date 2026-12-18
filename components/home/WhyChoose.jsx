import { Leaf, ChefHat, Utensils, HeartHandshake } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/UI";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Motion";
const items = [
  {
    Icon: Leaf,
    title: "Fresh-first thinking",
    desc: "Seasonal ingredients and regional menu inspiration.",
  },
  {
    Icon: ChefHat,
    title: "Culinary care",
    desc: "Thoughtful preparation and considered presentation.",
  },
  {
    Icon: Utensils,
    title: "Menus that fit",
    desc: "Flexible food preferences and service styles.",
  },
  {
    Icon: HeartHandshake,
    title: "People at the centre",
    desc: "A catering plan shaped around your occasion.",
  },
];
export default function WhyChoose() {
  return (
    <section className="py-12 sm:py-16 lg:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            center
            eyebrow="Our approach"
            title={
              <>
                The ingredients of a{" "}
                <span className="text-[#347A39]">great gathering.</span>
              </>
            }
          />
        </Reveal>
        <Stagger className="mt-7 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-4 lg:grid-cols-4">
          {items.map(({ Icon, title, desc }, i) => (
            <StaggerItem key={title}>
              <article className="group h-full rounded-[20px] border border-[#E9DED2] p-4 transition sm:rounded-[24px] sm:p-6 hover:-translate-y-1 hover:border-[#F47B20]">
                <span
                  className={`grid h-11 w-11 place-items-center rounded-[13px] sm:h-14 sm:w-14 sm:rounded-[17px] ${i % 2 ? "bg-[#FFF0DD] text-[#C92127]" : "bg-[#EAF5E8] text-[#347A39]"}`}
                >
                  <Icon
                    size={26}
                    className="transition-transform group-hover:rotate-[-8deg] group-hover:scale-110"
                  />
                </span>
                <h3 className="mt-4 text-[15px] font-bold leading-snug sm:mt-6 sm:text-lg">
                  {title}
                </h3>
                <p className="mt-2 text-xs leading-5 sm:text-sm sm:leading-6 text-[#786B60]">
                  {desc}
                </p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
