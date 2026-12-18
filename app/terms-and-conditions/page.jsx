import { Container, headingFont } from "@/components/ui/UI";
import { metadataFor } from "@/lib/seo";
export const metadata = metadataFor(
  "Terms & Conditions",
  "Initial website terms and catering enquiry information.",
  "/terms-and-conditions",
);
export default function Page() {
  return (
    <Container className="max-w-4xl! py-16">
      <h1 className={`${headingFont} text-5xl font-bold`}>
        Terms & Conditions
      </h1>
      <div className="mt-8 grid gap-5 text-[#786B60] leading-7">
        <p>
          These are initial website terms, subject to confirmation and legal
          review by the business before public launch.
        </p>
        <h2 className="text-xl font-bold text-[#211C17]">Menus and images</h2>
        <p>
          The food and catering descriptions and generated photography are
          illustrative. Menu items, allergens, availability and service details
          must be confirmed before any order.
        </p>
        <h2 className="text-xl font-bold text-[#211C17]">
          Quotations and bookings
        </h2>
        <p>
          An enquiry is not a confirmed booking. No payment is collected through
          this website. Final pricing, scope, date, cancellation terms and
          service arrangements must be agreed separately.
        </p>
        <h2 className="text-xl font-bold text-[#211C17]">
          Business information
        </h2>
        <p>
          The business must supply its confirmed contact details, service terms
          and applicable policies before launch.
        </p>
      </div>
    </Container>
  );
}
