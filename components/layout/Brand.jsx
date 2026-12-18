import Link from "next/link";
export default function Brand({ light = false }) {
  return (
    <Link
      href="/"
      aria-label="SpicyVenue home"
      className={`inline-flex shrink-0 items-center gap-2 sm:gap-2.5 ${light ? "text-white" : "text-[#211C17]"}`}
    >
      <svg
        aria-hidden="true"
        width="46"
        height="46"
        className="h-10 w-10 shrink-0 sm:h-[46px] sm:w-[46px]"
        viewBox="0 0 48 48"
        fill="none"
      >
        <rect width="48" height="48" rx="15" fill="#C92127" />
        <path d="M11 24C16 39 34 39 39 24H11Z" fill="#FFF8EF" />
        <path
          d="M17 20C13 15 21 15 17 9M24 20C20 15 28 15 24 9M31 20C27 15 35 15 31 9"
          stroke="#FFB347"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M34 35c5-3 6-7 4-11"
          stroke="#347A39"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
      <span className="whitespace-nowrap text-[23px] font-bold sm:text-[25px] tracking-[-.065em]">
        Spicy
        <span className={light ? "text-[#FFB347]" : "text-[#C92127]"}>
          Venue
        </span>
        <span className="text-[#347A39]">.</span>
      </span>
    </Link>
  );
}
