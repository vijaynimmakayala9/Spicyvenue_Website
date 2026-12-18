"use client";
import { motion, useReducedMotion } from "motion/react";
import { Magnetic } from "@/components/animations/Motion";
import {
  ArrowDown,
  Leaf as LeafIcon,
  Utensils,
  HeartHandshake,
} from "lucide-react";
import { Container, Button, Photo, headingFont } from "@/components/ui/UI";
import {
  Underline,
  Chilli,
  Leaf,
  Orbit,
  Steam,
} from "@/components/svg/Decorations";
export default function Hero() {
  const reduce = useReducedMotion();
  return (
    <section className="relative isolate overflow-hidden bg-[#FFF8EF]">
      <div className="pointer-events-none absolute -left-28 top-10 h-96 w-96 rounded-full bg-[#F47B20]/10 blur-[100px]" />
      <div className="pointer-events-none absolute right-0 top-0 h-full w-2/5 bg-[radial-gradient(ellipse_at_center,#F9E3C8_0%,transparent_70%)]" />
      <Container className="relative grid min-w-0 items-center gap-8 pb-8 pt-8 sm:gap-9 sm:pb-12 sm:pt-12 md:grid-cols-[1.05fr_.95fr] lg:min-h-[620px] lg:gap-10 lg:py-14 xl:min-h-[665px] xl:gap-16">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 min-w-0"
        >
          <div className="mb-4 sm:mb-6 inline-flex items-center gap-2 rounded-full border border-[#E5D7C6] bg-white/65 px-3 py-2 text-[10px] sm:text-xs font-bold uppercase tracking-[.13em] text-[#347A39]">
            <LeafIcon size={14} /> Food made for sharing
          </div>
          <h1
            className={`${headingFont} text-[clamp(3.15rem,9.8vw,4.7rem)] font-bold leading-[.88] tracking-[-.045em] md:text-[clamp(3.1rem,5.8vw,7.1rem)] md:leading-[.86]`}
          >
            Good food.
            <br />
            Great{" "}
            <span className="relative inline-block max-w-full text-[#C92127]">
              gatherings.
              <Underline className="absolute -bottom-3 left-0 w-[95%]" />
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-[15px] leading-[1.75] sm:mt-8 sm:text-[17px] sm:leading-8 text-[#786B60]">
            From everyday office lunches to unforgettable celebrations, bring
            people together with vibrant Indian flavours and thoughtful
            catering.
          </p>
          <div className="mt-6 grid max-w-[450px] grid-cols-2 gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:gap-3">
            <Magnetic>
              <Button
                href="/get-quote"
                className="w-full px-2.5! text-xs! min-[400px]:text-sm! sm:w-auto sm:px-6!"
              >
                Plan your event
              </Button>
            </Magnetic>
            <Button
              href="/menu"
              variant="outline"
              className="px-2.5! text-xs! min-[400px]:text-sm! sm:px-6!"
            >
              Explore our menu
            </Button>
          </div>
          <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2.5 border-t border-[#E9DED2] pt-4 text-xs font-bold sm:mt-8 sm:gap-x-6 sm:pt-5 sm:text-sm text-[#453A30]">
            <span className="flex items-center gap-2">
              <LeafIcon size={17} className="text-[#347A39]" /> Regional
              flavours
            </span>
            <span className="flex items-center gap-2">
              <Utensils size={17} className="text-[#F47B20]" /> Custom menus
            </span>
            <span className="flex items-center gap-2">
              <HeartHandshake size={17} className="text-[#C92127]" /> Every
              occasion
            </span>
          </div>
        </motion.div>
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.12 }}
          className="relative mx-auto w-full max-w-[610px] px-3 pb-3 pt-3 sm:px-6 lg:px-9 lg:pb-4 lg:pt-5"
        >
          <div className="absolute inset-2 rounded-t-[50%] rounded-b-[34px] border border-[#D9A86C] sm:inset-5" />
          <div className="absolute inset-0 -rotate-3 rounded-t-[50%] rounded-b-[38px] border border-[#347A39]/25" />
          <Photo
            src="/images/hero.webp"
            alt="A colourful Indian feast on a brass thali with rice, curries and fresh chutneys"
            priority
            className="aspect-[1.13] rounded-t-[45%] rounded-b-[24px] border-[5px] md:aspect-[.95] sm:rounded-b-[30px] sm:border-[6px] border-white shadow-[0_18px_65px_#76401825]"
            sizes="(max-width: 1024px) 95vw, 48vw"
          />
          <Chilli className="absolute -left-1 top-[15%] w-16 sm:-left-3 sm:w-24 lg:w-28" />
          <Leaf className="absolute -right-1 bottom-[9%] w-20 sm:-right-4 sm:w-28 lg:w-36" />
          <Orbit className="absolute -right-1 top-[4%] w-20 rounded-full shadow-lg sm:-right-3 sm:w-24 lg:w-32" />
          <Steam className="absolute bottom-6 left-8 w-12 sm:w-16" />
        </motion.div>
      </Container>
      <div className="border-t border-[#E6D8C6] bg-white/50">
        <Container className="flex flex-wrap items-center justify-between gap-3 py-4 sm:py-5">
          <span className="text-xs font-bold uppercase tracking-[.2em] text-[#786B60]">
            Made for your occasion
          </span>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-bold sm:gap-x-6 sm:text-sm">
            <span>Corporate</span>
            <span className="text-[#F47B20]">✳</span>
            <span>Hostels</span>
            <span className="text-[#F47B20]">✳</span>
            <span>Weddings</span>
            <span className="text-[#F47B20]">✳</span>
            <span>Private events</span>
          </div>
          <a
            href="#services"
            className="hidden h-9 w-9 items-center justify-center rounded-full border border-[#D8C8B7] transition lg:mr-12 2xl:mr-0 hover:border-[#C92127] lg:flex"
            aria-label="Scroll to catering services"
          >
            <ArrowDown size={17} />
          </a>
        </Container>
      </div>
    </section>
  );
}
