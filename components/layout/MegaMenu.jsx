"use client";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  ArrowRight,
  Building2,
  House,
  Heart,
  PartyPopper,
  Sparkles,
} from "lucide-react";
import { categories, services } from "@/data/site";
import { Photo, headingFont } from "@/components/ui/UI";

const serviceIcons = {
  building: Building2,
  home: House,
  heart: Heart,
  party: PartyPopper,
  sparkles: Sparkles,
};

export default function MegaMenu({ kind, onClose, onMouseEnter }) {
  const catering = kind === "catering";
  const reduce = useReducedMotion();
  const items = catering ? services : categories;
  return (
    <motion.div
      id={`desktop-${kind}-menu`}
      initial={reduce ? false : { opacity: 0, y: -6, scale: 0.99 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -5 }}
      transition={{ duration: reduce ? 0 : 0.2 }}
      onMouseEnter={onMouseEnter}
      className="absolute inset-x-10 top-full z-50 pt-3 xl:inset-x-14"
    >
      <div className="grid max-h-[calc(100dvh-135px)] grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(230px,0.9fr)] gap-3 overflow-y-auto rounded-[26px] border border-[#E9DED2] bg-white p-4 shadow-[0_22px_70px_#211C1726] xl:p-5">
        <div className="col-span-2 min-w-0 p-2">
          <div className="mb-4 flex items-center justify-between gap-4 border-b border-[#E9DED2] pb-4">
            <h2 className={`${headingFont} text-3xl font-bold leading-none`}>
              {catering
                ? "Catering for every occasion"
                : "Find your favourite flavours"}
            </h2>
            <Link
              href={catering ? "/catering" : "/menu"}
              onClick={onClose}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#FFF8EF] px-4 py-2 text-xs font-bold text-[#C92127] transition hover:bg-[#FDE8E5] focus-visible:outline-2 focus-visible:outline-[#C92127]"
            >
              {catering ? "All catering services" : "View full menu"}{" "}
              <ArrowUpRight size={15} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {items.map((item) => {
              const Icon = serviceIcons[item.icon];
              return (
                <Link
                  key={item.slug}
                  href={`/${catering ? "catering" : "menu"}/${item.slug}`}
                  onClick={onClose}
                  className="group flex min-w-0 items-center gap-3 rounded-[17px] border border-transparent p-2.5 transition hover:border-[#E9DED2] hover:bg-[#FFF8EF] focus-visible:outline-2 focus-visible:outline-[#C92127]"
                >
                  {catering ? (
                    <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-[15px] border border-[#DDE9D9] bg-[#F1F7EF] text-[#347A39]">
                      <Icon size={22} strokeWidth={1.8} />
                    </span>
                  ) : (
                    <Photo
                      src={item.image}
                      alt=""
                      className="h-12 w-12 shrink-0 rounded-[14px]"
                      sizes="48px"
                    />
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-bold text-[#211C17] group-hover:text-[#C92127]">
                      {catering ? item.title : item.name}
                    </span>
                    {catering && (
                      <span className="mt-1 block text-xs leading-relaxed text-[#786B60]">
                        {item.subtitle}
                      </span>
                    )}
                  </span>
                  <ArrowUpRight
                    size={16}
                    className="shrink-0 text-[#C92127] opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100"
                  />
                </Link>
              );
            })}
          </div>
        </div>
        <Link
          href={catering ? "/get-quote" : "/menu/andhra"}
          onClick={onClose}
          className="group relative isolate flex min-h-[250px] flex-col justify-end overflow-hidden rounded-[20px] p-5 text-white"
        >
          <span className="absolute inset-0 -z-20">
            <Photo
              src={catering ? "/images/wedding.webp" : "/images/veg-thali.webp"}
              alt=""
              className="h-full w-full"
              sizes="380px"
            />
          </span>
          <span className="absolute inset-0 -z-10 bg-gradient-to-t from-[#211C17]/95 via-[#211C17]/35 to-[#211C17]/5" />
          <span className={`${headingFont} text-4xl font-bold leading-[.92]`}>
            {catering ? "Make it memorable." : "A feast of flavours."}
          </span>
          <span className="mt-3 inline-flex w-fit items-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-bold text-[#C92127]">
            {catering ? "Plan your event" : "Explore Andhra dishes"}{" "}
            <ArrowRight
              size={15}
              className="transition-transform group-hover:translate-x-1"
            />
          </span>
        </Link>
      </div>
    </motion.div>
  );
}
