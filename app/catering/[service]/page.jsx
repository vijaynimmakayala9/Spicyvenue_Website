import { notFound } from "next/navigation";
import {
  CheckCircle2,
  Utensils,
  CalendarDays,
  HeartHandshake,
} from "lucide-react";
import { services } from "@/data/site";
import {
  PageHero,
  Container,
  SectionHeading,
  Button,
  Photo,
  ServiceCard,
  headingFont,
} from "@/components/ui/UI";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Motion";
import CateringProcess from "@/components/home/CateringProcess";
import { metadataFor } from "@/lib/seo";
export function generateStaticParams() {
  return services.map((s) => ({ service: s.slug }));
}
export async function generateMetadata({ params }) {
  const { service } = await params;
  const item = services.find((s) => s.slug === service);
  return item
    ? metadataFor(item.title, item.description, `/catering/${item.slug}`)
    : {};
}
export default async function Page({ params }) {
  const { service } = await params;
  const item = services.find((s) => s.slug === service);
  if (!item) notFound();
  const event = {
    corporate: "Corporate",
    hostel: "Hostel",
    wedding: "Wedding",
    events: "Family function",
    festivals: "Festival",
  }[item.slug];
  return (
    <>
      <PageHero
        eyebrow={item.title}
        title={
          <>
            {item.subtitle}. <span className="text-[#C92127]">SpicyVenue.</span>
          </>
        }
        description={item.description}
        image={item.image}
      >
        <Button href={`/get-quote?event=${encodeURIComponent(event)}`}>
          Plan your event
        </Button>
        <Button href="/menu" variant="outline">
          Explore menu
        </Button>
      </PageHero>
      <section className="py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <SectionHeading
              eyebrow="Designed around your needs"
              title="Choose the experience that fits."
              description="We help you shape your catering enquiry with the menu, style and schedule that suit your gathering."
            />
            <div className="mt-7 grid gap-3">
              {item.options.map((x) => (
                <div
                  key={x}
                  className="flex items-center gap-3 rounded-2xl border border-[#E9DED2] p-4"
                >
                  <CheckCircle2 className="text-[#347A39]" size={21} />
                  <span className="font-bold">{x}</span>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal>
            <Photo
              src={item.image}
              alt={item.title + " ideas"}
              className="aspect-square rounded-[30px] border-4 border-[#FFF8EF]"
            />
          </Reveal>
        </Container>
      </section>
      <section className="bg-[#FFF8EF] py-14">
        <Container>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              [Utensils, "Menu", "Choose cuisine and food preferences."],
              [
                CalendarDays,
                "Schedule",
                "Tell us the date and service timing.",
              ],
              [
                HeartHandshake,
                "Service",
                "Discuss your venue and service requirements.",
              ],
            ].map(([Icon, t, d]) => (
              <div
                key={t}
                className="rounded-2xl border border-[#E9DED2] bg-white p-6"
              >
                <Icon className="text-[#C92127]" size={27} />
                <h2 className={`${headingFont} mt-3 text-3xl font-bold`}>
                  {t}
                </h2>
                <p className="mt-2 text-sm text-[#786B60]">{d}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
      <CateringProcess />
      <section className="py-16">
        <Container>
          <SectionHeading title="Explore more catering services." />
          <Stagger className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services
              .filter((s) => s.slug !== item.slug)
              .slice(0, 3)
              .map((s) => (
                <StaggerItem key={s.slug}>
                  <ServiceCard item={s} />
                </StaggerItem>
              ))}
          </Stagger>
        </Container>
      </section>
    </>
  );
}
