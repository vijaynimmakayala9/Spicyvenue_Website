import { PageHero } from "@/components/ui/UI";
import FAQSection from "@/components/home/FAQSection";
import { metadataFor } from "@/lib/seo";
export const metadata = metadataFor(
  "Frequently Asked Questions",
  "Learn more about menu customisation, catering enquiries and event planning.",
  "/faqs",
);
export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Frequently asked questions"
        title={
          <>
            <span className="text-[#C92127]">Answers</span> before the occasion.
          </>
        }
        description="Helpful information on food preferences, recurring meal plans and catering quotations."
      />
      <FAQSection full />
    </>
  );
}
