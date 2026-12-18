import { Container, headingFont } from "@/components/ui/UI";
import { metadataFor } from "@/lib/seo";
export const metadata = metadataFor(
  "Privacy Policy",
  "Information about the demonstration website and local enquiry form.",
  "/privacy-policy",
);
export default function Page() {
  return (
    <Container className="max-w-4xl! py-16">
      <h1 className={`${headingFont} text-5xl font-bold`}>Privacy Policy</h1>
      <div className="mt-8 grid gap-5 text-[#786B60] leading-7">
        <p>
          This is an initial website privacy notice, to be reviewed and
          completed by the business before public launch.
        </p>
        <h2 className="text-xl font-bold text-[#211C17]">
          Enquiry information
        </h2>
        <p>
          The current quotation form processes your details in the browser to
          prepare an enquiry. It does not send information to a SpicyVenue
          server or store it in a database.
        </p>
        <h2 className="text-xl font-bold text-[#211C17]">
          Sharing information
        </h2>
        <p>
          If configured, email and WhatsApp links open a third-party service.
          You can review the message before sending it. Those services have
          their own privacy practices.
        </p>
        <h2 className="text-xl font-bold text-[#211C17]">
          Launch requirements
        </h2>
        <p>
          Contact details, hosting and analytics disclosures, data retention
          practices and applicable privacy obligations must be confirmed by the
          business before publication.
        </p>
      </div>
    </Container>
  );
}
