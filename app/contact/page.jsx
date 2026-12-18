import Link from "next/link";
import { Phone, Mail, ClipboardList } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import {
  PageHero,
  Container,
  SectionHeading,
  Button,
  headingFont,
} from "@/components/ui/UI";
import { site } from "@/data/site";
import { metadataFor } from "@/lib/seo";
export const metadata = metadataFor(
  "Contact SpicyVenue",
  "Contact SpicyVenue or prepare a catering enquiry for your next event.",
  "/contact",
);
export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Contact & enquiries"
        title={
          <>
            Good food starts with{" "}
            <span className="text-[#C92127]">a conversation.</span>
          </>
        }
        description="Planning a celebration, a recurring meal programme or a corporate lunch? Share your requirements with us."
        image="/images/corporate.webp"
      >
        <Button href="/get-quote">Prepare an enquiry</Button>
      </PageHero>
      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading title="Let’s plan your gathering." />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <Link
              href="/get-quote"
              className="rounded-2xl border border-[#E9DED2] p-6 hover:border-[#C92127]"
            >
              <ClipboardList className="text-[#C92127]" size={30} />
              <h2 className={`${headingFont} mt-4 text-3xl font-bold`}>
                Catering enquiry
              </h2>
              <p className="mt-3 text-sm leading-6 text-[#786B60]">
                Fill out the personalised quotation form.
              </p>
            </Link>
            {site.phone && (
              <a
                href={`tel:${site.phone}`}
                className="rounded-2xl border border-[#E9DED2] p-6"
              >
                <Phone className="text-[#C92127]" />
                <h2 className="mt-4 font-bold">Call us</h2>
                <p className="mt-2">{site.phone}</p>
              </a>
            )}
            {site.email && (
              <a
                href={`mailto:${site.email}`}
                className="rounded-2xl border border-[#E9DED2] p-6"
              >
                <Mail className="text-[#C92127]" />
                <h2 className="mt-4 font-bold">Email us</h2>
                <p className="mt-2 break-all">{site.email}</p>
              </a>
            )}
            {site.whatsapp && (
              <a
                href={`https://wa.me/${site.whatsapp}`}
                className="rounded-2xl border border-[#E9DED2] p-6"
              >
                <FaWhatsapp
                  aria-hidden="true"
                  className="text-[#25D366]"
                  size={30}
                />
                <h2 className="mt-4 font-bold">WhatsApp us</h2>
                <p className="mt-2">Start a conversation</p>
              </a>
            )}
          </div>
          {!site.phone && !site.email && !site.whatsapp && (
            <p className="mt-6 text-sm text-[#786B60]">
              Contact channels have not been configured yet. You can prepare and
              download an enquiry from the quotation page.
            </p>
          )}
        </Container>
      </section>
    </>
  );
}
