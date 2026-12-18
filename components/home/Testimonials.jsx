"use client";
import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { Container, SectionHeading, headingFont } from "@/components/ui/UI";
import { testimonials } from "@/data/testimonials";
export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  if (!testimonials.length) return null;
  const item = testimonials[index];
  const change = (d) =>
    setIndex((i) => (i + d + testimonials.length) % testimonials.length);
  return (
    <section className="bg-[#F3F8EF] py-16">
      <Container>
        <SectionHeading center title="From our guests." />
        <div className="relative mx-auto mt-8 max-w-3xl rounded-[26px] border border-[#D6E4CF] bg-white p-7 text-center sm:p-10">
          <Quote className="mx-auto text-[#F47B20]" size={34} />
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={reduce ? false : { opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
            >
              <p
                className={`${headingFont} mt-4 text-3xl font-bold leading-[1.15]`}
              >
                {item.review}
              </p>
              <p className="mt-5 font-bold">{item.name}</p>
              <p className="mt-1 text-sm text-[#786B60]">{item.event}</p>
              {Number.isInteger(item.rating) &&
                item.rating >= 1 &&
                item.rating <= 5 && (
                  <div
                    aria-label={`${item.rating} out of 5 stars`}
                    className="mt-3 flex justify-center gap-1"
                  >
                    {Array.from({ length: item.rating }, (_, i) => (
                      <Star
                        key={i}
                        size={16}
                        fill="#F47B20"
                        className="text-[#F47B20]"
                      />
                    ))}
                  </div>
                )}
            </motion.div>
          </AnimatePresence>
          <div className="mt-6 flex justify-center gap-3">
            <button
              aria-label="Previous review"
              type="button"
              onClick={() => change(-1)}
              className="grid h-10 w-10 place-items-center rounded-full border border-[#E9DED2]"
            >
              <ChevronLeft />
            </button>
            <span className="self-center text-xs">
              {index + 1}/{testimonials.length}
            </span>
            <button
              aria-label="Next review"
              type="button"
              onClick={() => change(1)}
              className="grid h-10 w-10 place-items-center rounded-full border border-[#E9DED2]"
            >
              <ChevronRight />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
