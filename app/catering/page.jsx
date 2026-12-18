import {
  PageHero,
  Container,
  ServiceCard,
  Button,
  SectionHeading,
} from "@/components/ui/UI";
import { Stagger, StaggerItem } from "@/components/animations/Motion";
import { services } from "@/data/site";
import CateringProcess from "@/components/home/CateringProcess";
import FinalCTA from "@/components/home/FinalCTA";
import { metadataFor } from "@/lib/seo";
export const metadata = metadataFor(
  "Catering Services",
  "Explore corporate, hostel, wedding, festival and private event catering services.",
  "/catering",
);
export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="SpicyVenue catering"
        title={
          <>
            Food for <span className="text-[#C92127]">every occasion.</span>
          </>
        }
        description="From recurring meal programmes to special celebrations, explore our catering service concepts and create a menu for your event."
        image="/images/wedding.webp"
      >
        <Button href="/get-quote">Get a quote</Button>
      </PageHero>
      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading title="Find your catering experience." />
          <Stagger className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((item) => (
              <StaggerItem key={item.slug}>
                <ServiceCard item={item} />
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>
      <CateringProcess />
      <FinalCTA />
    </>
  );
}
