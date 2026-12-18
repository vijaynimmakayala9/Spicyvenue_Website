"use client";
import { useMemo, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Search, ArrowUpRight, X } from "lucide-react";
import { menu, categories } from "@/data/site";
import {
  Container,
  Photo,
  VegMark,
  headingFont,
  Button,
} from "@/components/ui/UI";
import Modal from "@/components/ui/Modal";
export default function MenuBrowser({ initial = "all" }) {
  const [category, setCategory] = useState(
      initial === "vegetarian" || initial === "non-vegetarian"
        ? "all"
        : initial,
    ),
    [type, setType] = useState(
      initial === "vegetarian" || initial === "non-vegetarian"
        ? initial
        : "all",
    ),
    [query, setQuery] = useState(""),
    [chosen, setChosen] = useState(null);
  const reduce = useReducedMotion();
  const filtered = useMemo(
    () =>
      menu.filter(
        (x) =>
          (category === "all" || x.category === category) &&
          (type === "all" || x.type === type) &&
          `${x.name} ${x.description}`
            .toLowerCase()
            .includes(query.toLowerCase().trim()),
      ),
    [category, type, query],
  );
  function clear() {
    setCategory("all");
    setType("all");
    setQuery("");
  }
  return (
    <section className="py-12 sm:py-20">
      <Container>
        <div className="rounded-[24px] border border-[#E9DED2] bg-[#FFF8EF] p-4 sm:p-6">
          <label className="flex items-center gap-2.5 rounded-full border border-[#E9DED2] bg-white px-3.5 py-3 sm:gap-3 sm:px-5">
            <Search className="shrink-0 text-[#786B60]" size={20} />
            <input
              aria-label="Search menu"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search dishes or ingredients"
              className="w-full min-w-0 bg-transparent text-base outline-none sm:text-sm"
            />
            {query && (
              <button aria-label="Clear search" onClick={() => setQuery("")}>
                <X size={17} />
              </button>
            )}
          </label>
          <div className="mt-4 flex flex-wrap gap-2">
            {[
              { slug: "all", name: "All cuisines" },
              ...categories.filter(
                (c) => !["vegetarian", "non-vegetarian"].includes(c.slug),
              ),
            ].map((c) => (
              <button
                key={c.slug}
                aria-pressed={category === c.slug}
                onClick={() => setCategory(c.slug)}
                className={`rounded-full border px-3 py-2 text-xs font-bold sm:px-4 sm:text-sm transition ${category === c.slug ? "border-[#C92127] bg-[#C92127] text-white" : "border-[#E9DED2] bg-white hover:border-[#C92127]"}`}
              >
                {c.name}
              </button>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#E9DED2] pt-4">
            {[
              ["all", "All preferences"],
              ["vegetarian", "Vegetarian"],
              ["non-vegetarian", "Non-vegetarian"],
            ].map(([id, label]) => (
              <button
                key={id}
                aria-pressed={type === id}
                onClick={() => setType(id)}
                className={`flex items-center gap-2 rounded-full border px-3 py-2 text-xs font-bold ${type === id ? "border-[#347A39] bg-[#EAF5E8] text-[#225C2A]" : "border-[#E9DED2] bg-white"}`}
              >
                {id !== "all" && <VegMark type={id} />} {label}
              </button>
            ))}
            <button
              className="ml-auto text-sm font-bold text-[#C92127] underline"
              onClick={clear}
            >
              Clear filters
            </button>
          </div>
        </div>
        <div className="my-6 flex flex-wrap items-center justify-between gap-2 text-sm">
          <p aria-live="polite" className="font-bold">
            {filtered.length} menu inspirations
          </p>
          <p className="text-[#786B60]">
            Illustrative menu and photos; confirm availability when enquiring.
          </p>
        </div>
        <motion.div
          layout={!reduce}
          className="grid gap-3 min-[440px]:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.article
                key={item.id}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="group flex flex-col rounded-[24px] border border-[#E9DED2] bg-white p-2 hover:border-[#F47B20] hover:shadow-lg"
              >
                <Photo
                  src={item.image}
                  alt={item.name + " inspiration"}
                  className="aspect-square rounded-[18px]"
                  sizes="(max-width: 640px) 90vw, 33vw"
                />
                <div className="flex flex-1 flex-col p-3 sm:p-4">
                  <span className="flex items-center gap-2 text-xs text-[#786B60]">
                    <VegMark type={item.type} />
                    {item.type === "vegetarian"
                      ? "Vegetarian"
                      : "Non-vegetarian"}
                  </span>
                  <h2
                    className={`${headingFont} mt-2 text-xl font-bold sm:text-2xl`}
                  >
                    {item.name}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-6 text-[#786B60]">
                    {item.description}
                  </p>
                  <button
                    onClick={() => setChosen(item)}
                    className="mt-5 flex items-center justify-between border-t border-[#E9DED2] pt-3 text-sm font-bold text-[#C92127]"
                  >
                    Dish details <ArrowUpRight size={18} />
                  </button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
        {filtered.length === 0 && (
          <div className="my-12 rounded-[24px] border border-dashed border-[#E9DED2] p-12 text-center">
            <h2 className="text-xl font-bold">No dishes match your filters.</h2>
            <button
              className="mt-4 font-bold text-[#C92127] underline"
              onClick={clear}
            >
              Reset filters
            </button>
          </div>
        )}
        <Modal
          open={!!chosen}
          onClose={() => setChosen(null)}
          title={chosen?.name || "Menu details"}
        >
          {chosen && (
            <>
              <Photo
                src={chosen.image}
                alt={chosen.name + " inspiration"}
                className="aspect-[1.4] rounded-2xl"
              />
              <h2 className={`${headingFont} mt-5 text-4xl font-bold`}>
                {chosen.name}
              </h2>
              <p className="mt-3 text-[#786B60] leading-7">
                {chosen.description}
              </p>
              <p className="mt-3 flex items-center gap-2 text-sm">
                <VegMark type={chosen.type} />
                {chosen.type}
              </p>
              <p className="mt-4 text-sm text-[#786B60]">
                Ask us about allergens, preparation requirements and
                availability when discussing your menu.
              </p>
              <Button
                className="mt-5"
                href={`/get-quote?dish=${encodeURIComponent(chosen.name)}`}
              >
                Enquire about this dish
              </Button>
            </>
          )}
        </Modal>
      </Container>
    </section>
  );
}
