"use client";
import { motion, useReducedMotion } from "motion/react";
import {
  CalendarDays,
  Utensils,
  ClipboardList,
  FileCheck,
  PartyPopper,
} from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/UI";
import { Reveal } from "@/components/animations/Motion";
import { processSteps } from "@/data/site";
const icons = [CalendarDays, Utensils, ClipboardList, FileCheck, PartyPopper];
export default function CateringProcess() {
  const reduce = useReducedMotion();
  return (
    <section className="border-y border-[#DFE9D8] bg-[#F3F8EF] py-12 sm:py-16 lg:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            center
            eyebrow="How it works"
            title={
              <>
                From planning to <span className="text-[#347A39]">plate.</span>
              </>
            }
            description="A simple, transparent process to plan the right food for your gathering."
          />
        </Reveal>
        <div className="relative mt-8 grid gap-5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-5 lg:gap-7">
          <svg
            aria-hidden="true"
            className="absolute left-[10%] top-8 hidden h-8 w-[80%] lg:block"
            viewBox="0 0 1000 32"
            preserveAspectRatio="none"
            fill="none"
          >
            <motion.path
              d="M0 16Q125 -15 250 16T500 16T750 16T1000 16"
              stroke="#F47B20"
              strokeWidth="2"
              strokeDasharray="4 8"
              initial={{ pathLength: reduce ? 1 : 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.7 }}
            />
          </svg>
          {processSteps.map(([title, desc], i) => {
            const Icon = icons[i];
            return (
              <Reveal
                key={title}
                delay={i * 0.1}
                className="relative z-10 flex items-start gap-4 text-left sm:block sm:text-center"
              >
                <div className="relative grid h-14 w-14 shrink-0 sm:mx-auto sm:h-16 sm:w-16 place-items-center rounded-full border border-[#BBD5B5] bg-white text-[#347A39] shadow-sm">
                  <Icon size={25} />
                  <span className="absolute -right-1 -top-1 grid h-6 w-6 place-items-center rounded-full bg-[#C92127] text-xs font-bold text-white">
                    {i + 1}
                  </span>
                </div>
                <div className="min-w-0 sm:mt-5">
                  <h3 className="font-bold">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-[#786B60] sm:mt-2">
                    {desc}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
