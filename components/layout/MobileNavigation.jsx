"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  ChevronDown,
  X,
  Phone,
  Mail,
  Home,
  BookOpen,
  Utensils,
  ConciergeBell,
  Images,
  MessageCircle,
} from "lucide-react";
import Brand from "./Brand";
import { Button, Photo } from "@/components/ui/UI";
import { navigation, services, categories, site } from "@/data/site";

const navIcons = {
  "/": Home,
  "/about": BookOpen,
  "/menu": Utensils,
  "/catering": ConciergeBell,
  "/gallery": Images,
  "/contact": MessageCircle,
};

export default function MobileNavigation({ open, onClose, pathname }) {
  const dialog = useRef(null);
  const closeButton = useRef(null);
  const [expanded, setExpanded] = useState(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open && !el.open) {
      el.showModal();
      closeButton.current?.focus();
    } else if (!open && el.open) el.close();
    if (open) {
      const old = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = old;
      };
    }
  }, [open]);
  const close = () => {
    setExpanded(null);
    onClose();
  };
  return (
    <dialog
      id="mobile-nav"
      ref={dialog}
      aria-label="Mobile menu"
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onClick={(event) => {
        if (event.target === dialog.current) close();
      }}
      className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-[440px] overflow-hidden border-0 bg-[#FFFDF9] p-0 text-[#211C17] shadow-2xl backdrop:bg-[#211C17]/55 backdrop:backdrop-blur-[3px]"
    >
      {open && (
        <motion.div
          initial={reduce ? false : { x: 40, opacity: 0.5 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: reduce ? 0 : 0.25, ease: "easeOut" }}
          className="flex h-full min-h-0 flex-col"
        >
          <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[#E9DED2] bg-white px-5 pb-4 pt-[max(16px,env(safe-area-inset-top))]">
            <div onClick={close}>
              <Brand />
            </div>
            <button
              ref={closeButton}
              onClick={close}
              aria-label="Close navigation"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#E9DED2] bg-white text-[#C92127] transition hover:bg-[#FDE8E5] focus-visible:outline-2 focus-visible:outline-[#347A39]"
            >
              <X size={23} strokeWidth={1.8} />
            </button>
          </div>

          <nav
            aria-label="Mobile navigation"
            className="min-h-0 flex-1 space-y-2 overflow-y-auto overscroll-contain px-4 py-5 sm:px-5"
          >
            {navigation.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              const Icon = navIcons[item.href];
              const hasChildren = ["/menu", "/catering"].includes(item.href);
              const isOpen = expanded === item.href;
              const catering = item.href === "/catering";
              return (
                <div key={item.href}>
                  <div
                    className={`flex min-h-[54px] items-center gap-1 rounded-2xl border transition ${active ? "border-[#F2D3CB] bg-[#FDEEE9] text-[#C92127]" : "border-transparent text-[#453A30] hover:bg-[#F8F1E9]"}`}
                  >
                    <Link
                      href={item.href}
                      onClick={close}
                      aria-current={active ? "page" : undefined}
                      className="flex min-w-0 flex-1 items-center gap-3 rounded-2xl px-3 py-3.5 text-[15px] font-bold focus-visible:outline-2 focus-visible:outline-[#347A39]"
                    >
                      <span
                        className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl ${active ? "bg-white text-[#C92127]" : "bg-[#F0F5EC] text-[#347A39]"}`}
                      >
                        <Icon size={18} strokeWidth={1.8} />
                      </span>
                      {item.label}
                      {!hasChildren && (
                        <ArrowUpRight
                          size={16}
                          className="ml-auto text-[#A78C76]"
                        />
                      )}
                    </Link>
                    {hasChildren && (
                      <button
                        type="button"
                        aria-label={`${isOpen ? "Collapse" : "Expand"} ${item.label}`}
                        aria-expanded={isOpen}
                        aria-controls={`mobile-sub-${catering ? "catering" : "menu"}`}
                        onClick={() => setExpanded(isOpen ? null : item.href)}
                        className="mr-1 grid h-11 w-11 shrink-0 place-items-center rounded-xl hover:bg-white focus-visible:outline-2 focus-visible:outline-[#347A39]"
                      >
                        <ChevronDown
                          size={19}
                          className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
                        />
                      </button>
                    )}
                  </div>
                  <AnimatePresence initial={false}>
                    {hasChildren && isOpen && (
                      <motion.div
                        id={`mobile-sub-${catering ? "catering" : "menu"}`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: reduce ? 0 : 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="ml-6 mt-2 space-y-1 border-l border-[#DCCFC1] pl-3">
                          {(catering ? services : categories).map((sub) => (
                            <Link
                              href={`/${catering ? "catering" : "menu"}/${sub.slug}`}
                              key={sub.slug}
                              onClick={close}
                              className="group flex items-center justify-between gap-2 rounded-xl px-3 py-3 text-sm font-medium text-[#786B60] transition hover:bg-[#F3F8EF] hover:text-[#347A39] focus-visible:outline-2 focus-visible:outline-[#347A39]"
                            >
                              <span>{catering ? sub.title : sub.name}</span>
                              <ArrowUpRight
                                size={14}
                                className="shrink-0 text-[#C92127]"
                              />
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
            <div className="relative isolate mt-5 min-h-[120px] overflow-hidden rounded-[20px] bg-[#265C30] p-5 text-white">
              <span className="absolute inset-0 -z-20">
                <Photo
                  src="/images/hero.webp"
                  alt=""
                  className="h-full w-full"
                  sizes="400px"
                />
              </span>
              <span className="absolute inset-0 -z-10 bg-gradient-to-r from-[#211C17]/95 to-[#211C17]/30" />
              <p className="max-w-[180px] text-lg font-bold leading-snug">
                Good food. Great gatherings.
              </p>
              <Link
                href="/get-quote"
                onClick={close}
                className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-white underline decoration-[#FFB347] underline-offset-4"
              >
                Plan your event <ArrowUpRight size={15} />
              </Link>
            </div>
            {(site.phone || site.email) && (
              <div className="grid gap-3 px-3 pb-3 pt-4 text-sm text-[#786B60]">
                {site.phone && (
                  <a
                    href={`tel:${site.phone}`}
                    className="flex items-center gap-2"
                  >
                    <Phone size={17} /> {site.phone}
                  </a>
                )}
                {site.email && (
                  <a
                    href={`mailto:${site.email}`}
                    className="flex min-w-0 items-center gap-2"
                  >
                    <Mail size={17} className="shrink-0" />
                    <span className="break-all">{site.email}</span>
                  </a>
                )}
              </div>
            )}
          </nav>

          <div
            className="shrink-0 border-t border-[#E9DED2] bg-white px-5 pt-4 pb-[max(16px,env(safe-area-inset-bottom))]"
            onClick={close}
          >
            <Button href="/get-quote" className="w-full">
              Get a Quote
            </Button>
          </div>
        </motion.div>
      )}
    </dialog>
  );
}
