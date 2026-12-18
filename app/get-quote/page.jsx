import { Suspense } from "react";
import { PageHero } from "@/components/ui/UI";
import QuoteForm from "@/components/forms/QuoteForm";
import { metadataFor } from "@/lib/seo";
export const metadata = metadataFor(
  "Get a Catering Quote",
  "Build and review a personalised catering enquiry with your event and menu preferences.",
  "/get-quote",
);
export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Personalised catering enquiry"
        title={
          <>
            Let’s plan{" "}
            <span className="text-[#C92127]">something delicious.</span>
          </>
        }
        description="Tell us about your event, guest count and preferences. Prepare a customised enquiry in six simple steps."
        image="/images/thali.webp"
      />
      <Suspense
        fallback={
          <div className="p-12 text-center">Preparing enquiry form…</div>
        }
      >
        <QuoteForm />
      </Suspense>
    </>
  );
}
