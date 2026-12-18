"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  motion,
  AnimatePresence,
  useScroll,
  useReducedMotion,
} from "motion/react";
import {
  ArrowUpRight,
  ChevronDown,
  Phone,
  Mail,
  Leaf,
  Menu,
  CalendarDays,
} from "lucide-react";
import Brand from "./Brand";
import MegaMenu from "./MegaMenu";
import MobileNavigation from "./MobileNavigation";
import { Container, Button } from "@/components/ui/UI";
import { navigation, site } from "@/data/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const path = usePathname();
  const desktopNav = useRef(null);
  const dropdownCloseTimer = useRef(null);
  const toggle = useRef(null);
  const trigger = useRef(null);
  const previousPath = useRef(path);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const cancelDropdownClose = useCallback(() => {
    if (dropdownCloseTimer.current) {
      clearTimeout(dropdownCloseTimer.current);
      dropdownCloseTimer.current = null;
    }
  }, []);
  const scheduleDropdownClose = useCallback(() => {
    cancelDropdownClose();
    dropdownCloseTimer.current = setTimeout(() => {
      dropdownCloseTimer.current = null;
      setDropdown(null);
    }, 250);
  }, [cancelDropdownClose]);
  useEffect(() => cancelDropdownClose, [cancelDropdownClose]);
  useEffect(() => {
    const scroll = () => setScrolled(window.scrollY > 24);
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 1100px)");
    const resize = () => {
      if (desktopQuery.matches) setOpen(false);
      else setDropdown(null);
    };
    desktopQuery.addEventListener("change", resize);
    return () => desktopQuery.removeEventListener("change", resize);
  }, []);
  useEffect(() => {
    const outside = (e) => {
      if (!desktopNav.current?.contains(e.target)) {
        cancelDropdownClose();
        setDropdown(null);
      }
    };
    const escape = (e) => {
      if (e.key === "Escape" && dropdown) {
        cancelDropdownClose();
        setDropdown(null);
        trigger.current?.focus();
      }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [dropdown, cancelDropdownClose]);
  useEffect(() => {
    if (previousPath.current !== path) {
      previousPath.current = path;
      setOpen(false);
      setDropdown(null);
    }
  }, [path]);
  const active = (href) =>
    href === "/" ? path === "/" : path.startsWith(href);
  const close = () => {
    cancelDropdownClose();
    setOpen(false);
    setDropdown(null);
  };
  const openDropdown = (kind, event) => {
    cancelDropdownClose();
    trigger.current = event.currentTarget;
    setDropdown(kind);
  };
  return (
    <header className="sticky top-0 z-50">
      <div className="bg-[#265C30] text-white">
        <Container className="flex min-h-[31px] items-center justify-between gap-3 py-1.5 text-[10px] font-medium sm:min-h-9 sm:text-[11px]">
          <span className="flex min-w-0 items-center gap-2">
            <Leaf size={13} className="shrink-0 text-[#AAD09A]" />
            <span className="truncate">
              Fresh flavours. Thoughtful catering.
            </span>
          </span>
          <div className="flex shrink-0 items-center gap-4 sm:gap-5">
            {site.phone && (
              <a
                href={`tel:${site.phone}`}
                aria-label="Call SpicyVenue"
                className="hidden items-center gap-1.5 hover:text-[#FFB347] md:flex"
              >
                <Phone size={12} /> {site.phone}
              </a>
            )}
            {site.email && (
              <a
                href={`mailto:${site.email}`}
                className="hidden max-w-[220px] items-center gap-1.5 hover:text-[#FFB347] lg:flex"
              >
                <Mail size={12} className="shrink-0" />
                <span className="truncate">{site.email}</span>
              </a>
            )}
            <Link
              href="/get-quote"
              onClick={close}
              className="flex items-center gap-1.5 font-bold text-[#FFF8EF] transition hover:text-[#FFB347]"
            >
              <span className="hidden sm:inline">Plan your next gathering</span>
              <span className="sm:hidden">Enquire</span>
              <ArrowUpRight size={12} />
            </Link>
          </div>
        </Container>
      </div>
      <div
        className={`relative border-b border-[#E9DED2] bg-[#FFFFFFF5] backdrop-blur-xl transition-shadow duration-300 ${scrolled ? "shadow-[0_6px_24px_#211C1712]" : ""}`}
      >
        <Container
          className={`relative flex min-w-0 items-center justify-between gap-3 transition-[padding] duration-300 min-[1100px]:gap-4 ${scrolled ? "py-2.5 sm:py-3" : "py-3 sm:py-4"}`}
        >
          <div className="min-w-0 shrink-0" onClick={close}>
            <Brand />
          </div>
          <nav
            ref={desktopNav}
            key={path}
            aria-label="Main navigation"
            onMouseEnter={cancelDropdownClose}
            onMouseLeave={scheduleDropdownClose}
            className="hidden min-w-0 flex-1 items-center justify-center min-[1100px]:flex"
          >
            <div className="flex items-center gap-0.5 rounded-full border border-[#EEE5DB] bg-[#FFFCF8] p-1 xl:gap-1">
              {navigation.map((n) => {
                const isMenu = n.href === "/menu" || n.href === "/catering";
                const kind = n.href === "/menu" ? "menu" : "catering";
                const selected = active(n.href);
                const expanded = isMenu && dropdown === kind;
                const cls = `relative inline-flex min-h-10 items-center gap-1.5 whitespace-nowrap rounded-full px-3 text-[13px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-[#347A39] xl:px-4 xl:text-sm ${selected || expanded ? "text-[#C92127]" : "text-[#453A30] hover:text-[#C92127]"}`;
                const label = (
                  <>
                    <span className="relative z-10">{n.label}</span>
                    {isMenu && (
                      <ChevronDown
                        size={13}
                        className={`relative z-10 shrink-0 transition-transform ${expanded ? "rotate-180" : ""}`}
                      />
                    )}
                    {selected && (
                      <motion.span
                        layoutId="nav-indicator"
                        className="absolute inset-0 rounded-full border border-[#F0D9CE] bg-[#FDEEE9]"
                        transition={{ duration: reduce ? 0 : 0.2 }}
                      />
                    )}
                  </>
                );
                return isMenu ? (
                  <button
                    key={n.href}
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={`desktop-${kind}-menu`}
                    onMouseEnter={(e) => openDropdown(kind, e)}
                    onClick={(e) => openDropdown(kind, e)}
                    className={cls}
                  >
                    {label}
                  </button>
                ) : (
                  <Link
                    key={n.href}
                    href={n.href}
                    onClick={close}
                    aria-current={selected ? "page" : undefined}
                    className={cls}
                  >
                    {label}
                  </Link>
                );
              })}
            </div>
            <AnimatePresence>
              {dropdown && (
                <MegaMenu
                  key={dropdown}
                  kind={dropdown}
                  onClose={close}
                  onMouseEnter={cancelDropdownClose}
                />
              )}
            </AnimatePresence>
          </nav>
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <div className="hidden sm:block" onClick={close}>
              <Button
                href="/get-quote"
                className="min-h-11! gap-2! px-4! py-2.5! xl:px-5!"
              >
                <CalendarDays size={17} className="hidden xl:block" /> Get a
                Quote
              </Button>
            </div>
            <button
              ref={toggle}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label="Open navigation"
              type="button"
              onClick={() => {
                setDropdown(null);
                setOpen(true);
              }}
              className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E0D4C7] bg-[#FFF8EF] text-[#C92127] transition hover:border-[#C92127] focus-visible:outline-2 focus-visible:outline-[#347A39] min-[1100px]:hidden"
            >
              <Menu
                size={23}
                strokeWidth={1.8}
                className="transition group-hover:scale-90"
              />
            </button>
          </div>
        </Container>
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-[#C92127] via-[#F47B20] to-[#347A39]"
          style={{ scaleX: scrollYProgress }}
        />
      </div>
      <MobileNavigation
        key={path}
        open={open}
        onClose={() => setOpen(false)}
        pathname={path}
      />
    </header>
  );
}
