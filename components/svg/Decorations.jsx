"use client";
import { motion, useReducedMotion } from "motion/react";
import { useId } from "react";
export function Underline({ className = "" }) {
  const reduce = useReducedMotion();
  return (
    <motion.svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 300 22"
      fill="none"
    >
      <motion.path
        d="M4 16C78 0 177 1 296 10M38 20C123 8 211 8 271 13"
        stroke="#F47B20"
        strokeWidth="3"
        strokeLinecap="round"
        initial={{ pathLength: reduce ? 1 : 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      />
    </motion.svg>
  );
}
export function Chilli({ className = "" }) {
  const reduce = useReducedMotion();
  return (
    <motion.svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 110 100"
      fill="none"
      animate={reduce ? {} : { rotate: [-7, 7, -7], y: [0, -6, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
    >
      <path
        d="M82 20C63 13 51 30 46 46C37 70 22 88 5 93C40 99 81 78 94 43C97 33 94 26 82 20Z"
        fill="#C92127"
        stroke="#A61920"
        strokeWidth="2"
      />
      <path
        d="M80 21C77 10 85 6 100 5"
        stroke="#347A39"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M76 34C67 45 62 61 53 69"
        stroke="#FFB347"
        strokeWidth="3"
        strokeLinecap="round"
        opacity=".8"
      />
    </motion.svg>
  );
}
export function Leaf({ className = "" }) {
  const reduce = useReducedMotion();
  return (
    <motion.svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 130 100"
      fill="none"
      animate={reduce ? {} : { rotate: [-4, 8, -4], y: [0, 6, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
    >
      <path
        d="M8 91C42 60 88 34 120 8"
        stroke="#347A39"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {[
        [32, 68, -24],
        [54, 51, -15],
        [75, 34, -8],
        [95, 19, 8],
      ].map(([x, y, r], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
          <path
            d="M0 0C-25 3-37-9-40-25C-16-24-5-13 0 0Z"
            fill={i % 2 ? "#6D9F4A" : "#347A39"}
          />
          <path d="M0 0C18-20 35-12 40-1C22 9 9 7 0 0Z" fill="#83AF53" />
        </g>
      ))}
    </motion.svg>
  );
}
export function Orbit({ className = "" }) {
  const id = useId();
  const reduce = useReducedMotion();
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 160 160">
      <defs>
        <path id={id} d="M80 80m-56 0a56 56 0 1 1 112 0a56 56 0 1 1-112 0" />
      </defs>
      <circle cx="80" cy="80" r="78" fill="#C92127" />
      <motion.g
        animate={reduce ? {} : { rotate: 360 }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "80px 80px" }}
      >
        <text fill="white" fontSize="10" letterSpacing="2.2" fontWeight="bold">
          <textPath href={`#${id}`}>MADE TO SHARE · MADE WITH LOVE · </textPath>
        </text>
      </motion.g>
      <path
        d="M66 85C68 69 85 64 96 61C95 79 91 92 75 94M67 88L89 68"
        fill="none"
        stroke="#FFF8EF"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
export function Trail({ className = "" }) {
  const reduce = useReducedMotion();
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 410 95"
      fill="none"
    >
      <motion.path
        d="M4 75C94 5 156 101 225 40S335 4 405 46"
        stroke="#EFA767"
        strokeDasharray="5 9"
        strokeLinecap="round"
        strokeWidth="2"
        initial={{ opacity: 0, pathLength: reduce ? 1 : 0 }}
        whileInView={{ opacity: 1, pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5 }}
      />
    </svg>
  );
}
export function Steam({ className = "" }) {
  const reduce = useReducedMotion();
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 100 60"
      fill="none"
    >
      {[25, 50, 75].map((x, i) => (
        <motion.path
          key={x}
          d={`M${x} 55c-20-15 20-21 0-45`}
          stroke="#F47B20"
          strokeWidth="2.5"
          strokeLinecap="round"
          animate={reduce ? {} : { opacity: [0.2, 0.9, 0.2], y: [5, -6, 5] }}
          transition={{ duration: 3, delay: i * 0.4, repeat: Infinity }}
        />
      ))}
    </svg>
  );
}
