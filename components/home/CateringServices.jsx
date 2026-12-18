import Link from "next/link";
import { Photo } from "@/components/ui/UI";
import { services } from "@/data/site";
import {
  Container,
  SectionHeading,
  ServiceCard,
  Button,
} from "@/components/ui/UI";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Motion";
export default function CateringServices() {
  return (
    <section
      id="services"
      className="scroll-mt-36 border-y border-[#E9DED2] bg-[#FFF8EF] py-12 sm:py-16 lg:py-24"
    >
      <Container>
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Catering for every occasion"
              title={
                <>
                  Your occasion.
                  <br />
                  <span className="text-[#C92127]">Our flavours.</span>
                </>
              }
              description="From a regular workplace meal to the biggest day of your life, discover a catering experience tailored to the gathering."
            />
            <Button href="/catering" variant="outline">
              All catering services
            </Button>
          </div>
        </Reveal>
        <Stagger className="mt-7 grid gap-4 sm:mt-10 sm:gap-5 md:grid-cols-3">
          {services.slice(0, 3).map((item) => (
            <StaggerItem key={item.slug}>
              <ServiceCard item={item} />
            </StaggerItem>
          ))}
        </Stagger>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          {services.slice(3).map((item) => (
            <Reveal key={item.slug}>
              <Link
                href={`/catering/${item.slug}`}
                className="group flex min-w-0 items-center gap-3 rounded-2xl sm:gap-4 border border-[#E9DED2] bg-white p-3 hover:border-[#F47B20]"
              >
                <div className="h-20 w-22 shrink-0 sm:h-24 sm:w-28 overflow-hidden rounded-xl">
                  <Photo
                    src={item.image}
                    alt={item.title}
                    className="h-full"
                    sizes="112px"
                  />
                </div>
                <div>
                  <p className="font-bold text-[#C92127]">{item.title}</p>
                  <p className="mt-1 text-sm leading-5 text-[#786B60]">
                    {item.subtitle}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
