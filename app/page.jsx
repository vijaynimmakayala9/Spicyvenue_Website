import Hero from "@/components/home/Hero";
import FoodCategories from "@/components/home/FoodCategories";
import CateringServices from "@/components/home/CateringServices";
import AboutSection from "@/components/home/AboutSection";
import SignatureMenu from "@/components/home/SignatureMenu";
import WhyChoose from "@/components/home/WhyChoose";
import Experiences from "@/components/home/Experiences";
import CateringProcess from "@/components/home/CateringProcess";
import GalleryPreview from "@/components/home/GalleryPreview";
import FAQSection from "@/components/home/FAQSection";
import QuoteStarter from "@/components/home/QuoteStarter";
import KitchenSection from "@/components/home/KitchenSection";
import Testimonials from "@/components/home/Testimonials";
import FinalCTA from "@/components/home/FinalCTA";
import { metadataFor } from "@/lib/seo";
export const metadata = metadataFor(
  "Indian Food & Catering",
  "Explore Indian food and catering for corporate meals, hostel dining, weddings and private events.",
  "/",
);
export default function Home() {
  return (
    <>
      <Hero />
      <FoodCategories />
      <CateringServices />
      <AboutSection />
      <SignatureMenu />
      <WhyChoose />
      <Experiences />
      <CateringProcess />
      <KitchenSection />
      <QuoteStarter />
      <GalleryPreview />
      <Testimonials />
      <FAQSection />
      <FinalCTA />
    </>
  );
}
