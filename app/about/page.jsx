import {
  PageHero,
  Button,
  Container,
  SectionHeading,
  Photo,
} from "@/components/ui/UI";
import AboutSection from "@/components/home/AboutSection";
import WhyChoose from "@/components/home/WhyChoose";
import FinalCTA from "@/components/home/FinalCTA";
import { metadataFor } from "@/lib/seo";
export const metadata = metadataFor(
  "Our Story",
  "Meet the SpicyVenue food and catering concept: regional Indian flavours and thoughtful experiences.",
  "/about",
);
export default function Page() {
  return (
    <>
      <PageHero
        variant="featured"
        eyebrow="Our story"
        title={
          <>
            Around the table,{" "}
            <span className="text-[#F7BA65]">we belong.</span>
          </>
        }
        description="SpicyVenue is built around the belief that great food brings people together. Discover a fresh approach to Indian food and catering."
        image="/images/kitchen.webp"
      >
        <Button href="/catering">Discover our services</Button>
      </PageHero>
      <AboutSection />
      <section className="border-y border-[#E9DED2] bg-[#F3F8EF] py-16">
        <Container className="grid items-center gap-10 lg:grid-cols-2">
          <Photo
            src="/images/hero.webp"
            alt="Indian food on a brass thali"
            className="aspect-[1.2] rounded-[28px]"
          />
          <SectionHeading
            eyebrow="Our philosophy"
            title="Rooted in flavour. Open to possibility."
            description="Our vision is to celebrate Indian culinary traditions while giving every gathering the freedom to create a menu of its own. From ingredient selection to presentation, every detail matters."
          />
        </Container>
      </section>
      <WhyChoose />
      <FinalCTA />
    </>
  );
}
