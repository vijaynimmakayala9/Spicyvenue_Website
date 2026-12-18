"use client";
import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import Link from "next/link";
import { site } from "@/data/site";
export default function Floating() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const cb = () => setShow(window.scrollY > 500);
    cb();
    window.addEventListener("scroll", cb, { passive: true });
    return () => window.removeEventListener("scroll", cb);
  }, []);
  return (
    <div className="fixed bottom-[max(12px,env(safe-area-inset-bottom))] right-3 z-40 flex flex-col items-end gap-2 sm:bottom-5 sm:right-6">
      {show && (
        <button
          aria-label="Back to top"
          className="grid h-10 w-10 place-items-center sm:h-11 sm:w-11 rounded-full border border-[#E9DED2] bg-white text-[#C92127] shadow-md transition hover:-translate-y-1"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
                .matches
                ? "instant"
                : "smooth",
            })
          }
        >
          <ArrowUp size={19} />
        </button>
      )}
      {site.phone && (
        <a
          aria-label="Call SpicyVenue"
          href={`tel:${site.phone}`}
          className="grid h-10 w-10 place-items-center sm:h-11 sm:w-11 rounded-full bg-[#C92127] text-white shadow-lg"
        >
          <Phone size={18} />
        </a>
      )}
      {site.whatsapp ? (
        <a
          aria-label="WhatsApp us"
          href={`https://wa.me/${site.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          className="grid h-11 w-11 place-items-center sm:h-12 sm:w-12 rounded-full bg-[#347A39] text-white shadow-lg"
        >
          <FaWhatsapp size={23} />
        </a>
      ) : (
        <Link
          aria-label="Catering enquiry"
          href="/get-quote"
          className="grid h-11 w-11 place-items-center sm:h-12 sm:w-12 rounded-full bg-[#347A39] text-white shadow-lg transition hover:-translate-y-1"
        >
          <MessageCircle size={23} />
        </Link>
      )}
    </div>
  );
}
