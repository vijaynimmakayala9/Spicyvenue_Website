"use client";
import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Plus } from "lucide-react";
import { Container, SectionHeading, Button } from "@/components/ui/UI";
import { faqs } from "@/data/site";
export default function FAQSection({ full = false }) {
  const [opened, setOpened] = useState(0);
  const reduce = useReducedMotion();
  return (
    <section className="bg-[#FFF8EF] py-12 sm:py-16 lg:py-24">
      <Container className="grid gap-7 lg:grid-cols-[.75fr_1.25fr] lg:gap-12">
        <div>
          <SectionHeading
            eyebrow="Good to know"
            title={
              <>
                Questions? <span className="text-[#C92127]">Let’s talk.</span>
              </>
            }
            description="Find answers to common catering and menu questions."
          />
          <Button href="/contact" variant="outline" className="mt-6">
            Contact us
          </Button>
        </div>
        <div className="grid gap-3">
          {faqs.slice(0, full ? faqs.length : 5).map((f, i) => (
            <article
              className={`rounded-2xl border bg-white transition ${opened === i ? "border-[#F47B20]" : "border-[#E9DED2]"}`}
              key={f.q}
            >
              <h3>
                <button
                  type="button"
                  aria-expanded={opened === i}
                  aria-controls={`faq-${i}`}
                  onClick={() => setOpened(opened === i ? -1 : i)}
                  className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left text-sm font-bold sm:px-5 sm:py-5 sm:text-base"
                >
                  <span>{f.q}</span>
                  <motion.span
                    animate={{ rotate: opened === i ? 45 : 0 }}
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#FFF0DD] text-[#C92127]"
                  >
                    <Plus size={18} />
                  </motion.span>
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {opened === i && (
                  <motion.div
                    id={`faq-${i}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: reduce ? 0 : 0.25 }}
                    className="overflow-hidden"
                  >
                    <p className="px-4 pb-4 text-sm sm:px-5 sm:pb-5 leading-7 text-[#786B60]">
                      {f.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
