"use client";
import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { menu } from "@/data/site";
import {
  Container,
  SectionHeading,
  Photo,
  VegMark,
  Button,
  headingFont,
} from "@/components/ui/UI";
import { Reveal } from "@/components/animations/Motion";
export default function SignatureMenu() {
  const [tab, setTab] = useState("all");
  const reduce = useReducedMotion();
  const list = menu.filter((x) => tab === "all" || x.type === tab).slice(0, 4);
  return (
    <section className="border-y border-[#E9DED2] bg-[#FAFAF7] py-12 sm:py-16 lg:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            center
            eyebrow="From our menu"
            title={
              <>
                A taste of <span className="text-[#C92127]">SpicyVenue.</span>
              </>
            }
            description="Discover some menu inspirations. Availability and ingredients can be confirmed during your enquiry."
          />
        </Reveal>
        <div className="mx-auto mt-7 flex w-fit max-w-full flex-wrap justify-center gap-1 rounded-full border border-[#E9DED2] bg-white p-1.5">
          {[
            ["all", "All dishes"],
            ["vegetarian", "Vegetarian"],
            ["non-vegetarian", "Non-vegetarian"],
          ].map(([id, label]) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              aria-pressed={tab === id}
              className={`rounded-full px-4 py-2.5 text-xs font-bold transition sm:px-6 sm:text-sm ${tab === id ? "bg-[#347A39] text-white" : "hover:bg-[#EAF5E8]"}`}
            >
              {label}
            </button>
          ))}
        </div>
        <motion.div
          layout
          className="mt-7 grid gap-3 min-[440px]:grid-cols-2 sm:mt-10 sm:gap-5 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {list.map((item) => (
              <motion.article
                layout={!reduce}
                key={item.id}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="group flex min-w-0 flex-col rounded-[22px] border border-[#E9DED2] bg-white p-2 transition hover:border-[#F47B20] hover:shadow-lg"
              >
                <Photo
                  src={item.image}
                  alt={item.name + " illustration"}
                  className="aspect-square rounded-[18px]"
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="flex flex-1 flex-col p-3 sm:p-4">
                  <div className="flex items-center gap-2 text-xs text-[#786B60]">
                    <VegMark type={item.type} />
                    {item.type === "vegetarian"
                      ? "Vegetarian"
                      : "Non-vegetarian"}
                  </div>
                  <h3
                    className={`${headingFont} mt-2 text-xl font-bold sm:text-2xl leading-tight`}
                  >
                    {item.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-[#786B60]">
                    {item.description}
                  </p>
                  <Link
                    href="/menu"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#C92127]"
                  >
                    Explore menu <ArrowUpRight size={16} />
                  </Link>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
        <div className="mt-8 text-center">
          <Button href="/menu">View full menu</Button>
        </div>
      </Container>
    </section>
  );
}
