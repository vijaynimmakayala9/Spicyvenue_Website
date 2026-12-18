import Link from "next/link";
import { ArrowUpRight, Mail, Phone, ArrowRight } from "lucide-react";
import Brand from "./Brand";
import { Container, Button, headingFont } from "@/components/ui/UI";
import { site, services } from "@/data/site";

const links = [
  ["About us", "/about"],
  ["Our menu", "/menu"],
  ["Gallery", "/gallery"],
  ["FAQs", "/faqs"],
  ["Contact", "/contact"],
];
const linkStyle =
  "group flex w-fit items-center gap-1.5 text-sm leading-6 text-[#786B60] transition hover:text-[#C92127] focus-visible:outline-2 focus-visible:outline-[#347A39]";

export default function Footer() {
  return (
    <footer className="border-t border-[#E9DED2] bg-gradient-to-b from-[#FFFCF8] to-[#FFF5E8]">
      <Container className="grid grid-cols-2 gap-x-5 gap-y-8 py-10 sm:gap-x-10 sm:py-14 lg:grid-cols-[1.3fr_.75fr_1fr_1fr] lg:gap-8 lg:py-16">
        <div className="col-span-2 min-w-0 border-b border-[#E9DED2] pb-7 lg:col-span-1 lg:border-0 lg:pb-0">
          <Brand />
          <h2
            className={`${headingFont} mt-5 max-w-xs text-3xl font-bold leading-[.95]`}
          >
            Food that brings{" "}
            <span className="text-[#347A39]">people together.</span>
          </h2>
          <p className="mt-3 max-w-xs text-sm leading-6 text-[#786B60]">
            Explore regional flavours and thoughtfully planned catering for your
            next gathering.
          </p>
          <Button href="/get-quote" className="mt-5">
            Plan an event
          </Button>
        </div>
        <div className="min-w-0">
          <h2 className="mb-4 inline-block border-b-2 border-[#F47B20] pb-2 font-bold">
            Explore
          </h2>
          <div className="grid gap-2.5">
            {links.map(([t, h]) => (
              <Link key={h} href={h} className={linkStyle}>
                {t}
                <ArrowUpRight
                  size={13}
                  className="shrink-0 opacity-0 transition group-hover:opacity-100"
                />
              </Link>
            ))}
          </div>
        </div>
        <div className="min-w-0">
          <h2 className="mb-4 inline-block border-b-2 border-[#347A39] pb-2 font-bold">
            Catering
          </h2>
          <div className="grid gap-2.5">
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`/catering/${s.slug}`}
                className={linkStyle}
              >
                {s.title}
              </Link>
            ))}
          </div>
        </div>
        <div className="col-span-2 min-w-0 rounded-[20px] border border-[#E9DED2] bg-white/70 p-5 lg:col-span-1 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0">
          <h2 className="mb-4 inline-block border-b-2 border-[#C92127] pb-2 font-bold">
            Let’s connect
          </h2>
          <div className="grid gap-3 text-sm text-[#786B60]">
            {site.phone && (
              <a href={`tel:${site.phone}`} className="flex items-center gap-2">
                <Phone size={16} className="shrink-0 text-[#347A39]" />{" "}
                {site.phone}
              </a>
            )}
            {site.email && (
              <a
                href={`mailto:${site.email}`}
                className="flex min-w-0 items-center gap-2"
              >
                <Mail size={16} className="shrink-0 text-[#347A39]" />{" "}
                <span className="break-all">{site.email}</span>
              </a>
            )}
            <p className="leading-6">
              Tell us about your event and let’s plan the menu together.
            </p>
            <Link
              href="/contact"
              className="group flex w-fit items-center gap-2 font-bold text-[#C92127]"
            >
              Contact & enquiries{" "}
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </Container>
      <div className="border-t border-[#E9DED2]">
        <Container className="flex flex-col gap-3 py-4 text-xs text-[#786B60] sm:flex-row sm:items-center sm:justify-between sm:py-5">
          <span>
            © {new Date().getFullYear()} SpicyVenue. All rights reserved.
          </span>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/privacy-policy" className="hover:text-[#C92127]">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-[#C92127]">
              Terms & Conditions
            </Link>
          </div>
        </Container>
      </div>
    </footer>
  );
}
