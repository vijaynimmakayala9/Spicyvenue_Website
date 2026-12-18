"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { gallery } from "@/data/site";
import { Container, Photo } from "@/components/ui/UI";
import Modal from "@/components/ui/Modal";
export default function Gallery() {
  const [category, setCategory] = useState("All"),
    [index, setIndex] = useState(null);
  const reduce = useReducedMotion();
  const items = gallery.filter(
    (g) => category === "All" || g.category === category,
  );
  const next = () => setIndex((i) => (i + 1) % items.length),
    prev = () => setIndex((i) => (i - 1 + items.length) % items.length);
  useEffect(() => {
    if (index === null) return;
    const key = (e) => {
      if (e.key === "ArrowRight") setIndex((i) => (i + 1) % items.length);
      if (e.key === "ArrowLeft")
        setIndex((i) => (i - 1 + items.length) % items.length);
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [index, items.length]);
  return (
    <section className="py-12 sm:py-20">
      <Container>
        <div className="mb-9 flex flex-wrap gap-2">
          {["All", "Food", "Events", "Corporate", "Kitchen"].map((c) => (
            <button
              key={c}
              aria-pressed={category === c}
              onClick={() => {
                setCategory(c);
                setIndex(null);
              }}
              className={`rounded-full border px-3.5 py-2.5 text-xs sm:px-5 sm:text-sm font-bold ${category === c ? "border-[#347A39] bg-[#347A39] text-white" : "border-[#E9DED2] hover:border-[#347A39]"}`}
            >
              {c}
            </button>
          ))}
        </div>
        <motion.div
          layout={!reduce}
          className="grid gap-3 min-[440px]:grid-cols-2 sm:gap-4 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {items.map((g, i) => (
              <motion.button
                layout={!reduce}
                key={g.title}
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIndex(i)}
                className="group relative overflow-hidden rounded-[22px] border border-[#E9DED2] text-left"
              >
                <Photo
                  src={g.image}
                  alt={g.title}
                  className="aspect-[1.2]"
                  sizes="33vw"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/75 to-transparent px-3 pb-3 pt-9 text-white sm:px-5 sm:pb-5 sm:pt-12">
                  <span className="text-sm font-bold sm:text-base">
                    {g.title}
                  </span>
                  <Maximize2 size={19} />
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
        <Modal
          open={index !== null}
          onClose={() => setIndex(null)}
          title="Gallery image viewer"
          wide
        >
          {index !== null && items[index] && (
            <>
              <Photo
                src={items[index].image}
                alt={items[index].title}
                className="max-h-[65dvh] aspect-square rounded-xl"
                sizes="80vw"
              />
              <div className="mt-4 flex items-center justify-between gap-3">
                <button
                  aria-label="Previous image"
                  onClick={prev}
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#E9DED2]"
                >
                  <ChevronLeft />
                </button>
                <div className="text-center">
                  <p className="font-bold">{items[index].title}</p>
                  <p className="text-xs text-[#786B60]">
                    {index + 1} / {items.length}
                  </p>
                </div>
                <button
                  aria-label="Next image"
                  onClick={next}
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#E9DED2]"
                >
                  <ChevronRight />
                </button>
              </div>
            </>
          )}
        </Modal>
        <p className="mt-5 text-sm text-[#786B60]">
          AI-generated visual inspiration, not photographs of completed client
          events.
        </p>
      </Container>
    </section>
  );
}
