"use client";
import { motion, useReducedMotion } from "motion/react";
import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
export function Reveal({ children, className = "", delay = 0, from = "up" }) {
  const reduce = useReducedMotion();
  const initial =
    from === "left" ? { x: -24 } : from === "right" ? { x: 24 } : { y: 23 };
  return (
    <motion.div
      className={`${className} motion-reduce:opacity-100! motion-reduce:transform-none!`}
      initial={reduce ? false : { opacity: 0, ...initial }}
      animate={reduce ? { opacity: 1, x: 0, y: 0 } : undefined}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, delay, ease: [0.21, 0.61, 0.35, 1] }}
    >
      {children}
    </motion.div>
  );
}
export function Stagger({ children, className = "" }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : "hidden"}
      animate={reduce ? "shown" : undefined}
      whileInView="shown"
      viewport={{ once: true, amount: 0.05 }}
      variants={{
        hidden: {},
        shown: { transition: { staggerChildren: 0.08 } },
      }}
    >
      {children}
    </motion.div>
  );
}
export function StaggerItem({ children, className = "" }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={`${className} motion-reduce:opacity-100! motion-reduce:transform-none!`}
      variants={{
        hidden: { opacity: reduce ? 1 : 0, y: reduce ? 0 : 18 },
        shown: { opacity: 1, y: 0, transition: { duration: 0.5 } },
      }}
    >
      {children}
    </motion.div>
  );
}
export function Parallax({ children, className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce), (max-width: 767px)")
        .matches
    )
      return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-parallax]",
        { yPercent: -4 },
        {
          yPercent: 4,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <div data-parallax className="h-full w-full scale-[1.10]">
        {children}
      </div>
    </div>
  );
}
export function Magnetic({ children, className = "" }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  function move(e) {
    if (reduce || e.pointerType !== "mouse") return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.transform = `translate(${(e.clientX - rect.left - rect.width / 2) * 0.13}px,${(e.clientY - rect.top - rect.height / 2) * 0.2}px)`;
  }
  function reset() {
    if (ref.current) ref.current.style.transform = "";
  }
  return (
    <div
      ref={ref}
      onPointerMove={move}
      onPointerLeave={reset}
      className={`inline-flex transition-transform duration-200 motion-reduce:transform-none! ${className}`}
    >
      {children}
    </div>
  );
}
