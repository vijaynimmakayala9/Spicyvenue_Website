import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  ArrowRight,
  Leaf as LeafIcon,
  Building2,
  House,
  Heart,
  PartyPopper,
  Sparkles,
  Utensils,
} from "lucide-react";
export const headingFont = "font-[family-name:var(--font-display)]";
export function Container({ children, className = "" }) {
  return (
    <div
      className={`mx-auto w-full min-w-0 max-w-[1440px] px-4 min-[380px]:px-5 sm:px-8 lg:px-10 xl:px-14 ${className}`}
    >
      {children}
    </div>
  );
}
export function Button({
  href,
  children,
  variant = "primary",
  className = "",
  type = "button",
  onClick,
  disabled = false,
}) {
  const styles =
    variant === "outline"
      ? "border border-[#D9C6B4] text-[#211C17] hover:border-[#C92127] hover:text-[#C92127] bg-white/50"
      : variant === "green"
        ? "bg-[#347A39] text-white hover:bg-[#225C2A]"
        : "bg-[#C92127] text-white hover:bg-[#A61920] shadow-[0_8px_24px_#C9212720]";
  const cls = `group inline-flex min-h-11 max-w-full items-center justify-center gap-2.5 rounded-full px-5 py-3 text-center text-[13px] font-bold sm:min-h-12 sm:gap-3 sm:px-6 sm:text-sm transition duration-300 active:scale-[.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#347A39] disabled:opacity-40 ${styles} ${className}`;
  return href ? (
    <Link href={href} className={cls}>
      {children}
      <ArrowUpRight
        size={17}
        className="shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </Link>
  ) : (
    <button type={type} onClick={onClick} disabled={disabled} className={cls}>
      {children}
      <ArrowRight size={17} />
    </button>
  );
}
export function SectionHeading({
  eyebrow,
  title,
  description,
  center = false,
}) {
  return (
    <div className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <p
          className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.14em] sm:text-xs sm:tracking-[.18em] text-[#347A39]"
          style={{ justifyContent: center ? "center" : "flex-start" }}
        >
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F47B20]" />
          {eyebrow}
        </p>
      )}
      <h2
        className={`${headingFont} text-[clamp(2.3rem,5vw,4.6rem)] leading-[.96] text-balance font-bold tracking-[-.035em] text-[#211C17]`}
      >
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-2xl text-[15px] leading-7 sm:mt-5 sm:text-base text-[#786B60]">
          {description}
        </p>
      )}
    </div>
  );
}
export function Photo({
  src,
  alt,
  className = "",
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
}) {
  return (
    <div className={`relative overflow-hidden bg-[#F2E8D8] ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover transition-transform duration-700 group-hover:scale-[1.055]"
      />
    </div>
  );
}
export function VegMark({ type }) {
  const veg = type === "vegetarian";
  return (
    <span
      className={`inline-flex h-4 w-4 items-center justify-center rounded-[2px] border ${veg ? "border-[#347A39]" : "border-[#C92127]"}`}
      aria-label={veg ? "Vegetarian" : "Non-vegetarian"}
    >
      <span
        className={`h-2 w-2 rounded-full ${veg ? "bg-[#347A39]" : "bg-[#C92127]"}`}
      />
    </span>
  );
}
const icons = {
  building: Building2,
  home: House,
  heart: Heart,
  party: PartyPopper,
  sparkles: Sparkles,
};
export function ServiceCard({ item }) {
  const Icon = icons[item.icon] || LeafIcon;
  return (
    <Link
      href={`/catering/${item.slug}`}
      className="group relative flex h-full flex-col rounded-[22px] border border-[#E5D8CC] bg-white p-2.5 shadow-[0_4px_16px_#4A271808] transition duration-300 sm:rounded-[24px] hover:-translate-y-1 hover:border-[#F47B20] hover:shadow-[0_16px_45px_#8C3F2014] focus-visible:outline-2 focus-visible:outline-[#C92127]"
    >
      <Photo
        src={item.image}
        alt={item.title + " inspiration"}
        className="aspect-[1.35] rounded-[17px]"
      />
      <div className="relative flex min-w-0 flex-1 flex-col px-3 pb-4 pt-7 sm:px-4 sm:pb-5 sm:pt-8">
        <div className="absolute -top-6 right-5 grid h-12 w-12 place-items-center rounded-full border-[3px] border-white bg-[#EAF5E8] text-[#347A39] shadow-sm">
          <Icon size={21} />
        </div>
        <h3
          className={`${headingFont} text-[clamp(1.6rem,2.7vw,2rem)] font-bold leading-tight`}
        >
          {item.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-6 text-[#786B60]">
          {item.description}
        </p>
        <div className="mt-5 flex items-center justify-between border-t border-[#E9DED2] pt-4 text-sm font-bold text-[#C92127]">
          Explore service{" "}
          <ArrowUpRight
            className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            size={19}
          />
        </div>
      </div>
    </Link>
  );
}
export function PageHero({
  eyebrow,
  title,
  description,
  image = "/images/thali.webp",
  imageAlt,
  children,
  variant = "default",
}) {
  if (variant === "featured") {
    return (
      <section className="relative isolate overflow-hidden border-b border-[#E9DED2] bg-[#173B26] py-10 sm:py-14 lg:py-[76px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_78%_38%,#347A3970_0%,transparent_36%),radial-gradient(ellipse_at_12%_100%,#F47B2024_0%,transparent_38%),linear-gradient(125deg,#142F20_0%,#1C482A_52%,#173B26_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[.08] [background-image:radial-gradient(#FFF_1px,transparent_1px)] [background-size:22px_22px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-32 h-[440px] w-[440px] rounded-full border border-white/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 -top-16 h-[300px] w-[300px] rounded-full bg-[#347A39]/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-36 -left-24 h-[340px] w-[340px] rounded-full border-[42px] border-[#F47B20]/[.05]"
        />
        <Container className="relative grid min-w-0 items-center gap-10 md:grid-cols-[.9fr_1.1fr] lg:gap-16">
          <div className="relative z-10">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-[10px] font-bold uppercase tracking-[.2em] text-[#C9E4BE] sm:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F47B20]" />
              {eyebrow}
            </p>
            <h1
              className={`${headingFont} mt-5 text-[clamp(2.8rem,6vw,5.8rem)] font-bold leading-[.94] text-balance tracking-[-.045em] text-white`}
            >
              {title}
            </h1>
            <p className="mt-5 max-w-xl text-[15px] leading-7 text-[#F4F1E9]/75 sm:text-lg sm:leading-8">
              {description}
            </p>
            <div className="mt-6 grid max-w-xl grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[.06] px-3 py-2 text-[11px] font-bold text-white/90 sm:text-xs">
                <LeafIcon size={15} className="shrink-0 text-[#9BCB7A]" />
                Regional flavours
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[.06] px-3 py-2 text-[11px] font-bold text-white/90 sm:text-xs">
                <Utensils size={15} className="shrink-0 text-[#FFB347]" />
                Thoughtful menus
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[.06] px-3 py-2 text-[11px] font-bold text-white/90 sm:text-xs">
                <Heart size={15} className="shrink-0 text-[#F7A29A]" />
                Made to share
              </span>
            </div>
            {children && (
              <div className="mt-6 flex flex-wrap gap-3 sm:mt-7">{children}</div>
            )}
          </div>
          <div className="group relative mx-auto w-full max-w-[680px]">
            <div
              aria-hidden="true"
              className="absolute -inset-2 rotate-2 rounded-[30px] bg-[#F47B20]/25 sm:-inset-3 sm:rounded-[38px]"
            />
            <Photo
              src={image}
              alt={
                imageAlt ||
                (typeof title === "string"
                  ? title
                  : eyebrow || "SpicyVenue food and catering")
              }
              priority
              className="relative aspect-[1.12] rounded-[24px] border border-white/20 shadow-[0_24px_70px_#071B0D80] sm:aspect-[1.35] sm:rounded-[32px] lg:aspect-[1.25]"
            />
            <div className="pointer-events-none absolute inset-0 rounded-[24px] bg-gradient-to-t from-[#102A1A]/70 via-transparent to-transparent sm:rounded-[32px]" />
            <div className="absolute right-3 top-3 flex items-center gap-2.5 rounded-2xl border border-white/70 bg-[#FFFCF8]/95 px-3 py-2.5 shadow-lg backdrop-blur sm:right-5 sm:top-5 sm:gap-3 sm:px-4 sm:py-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#FDEEE9] text-[#C92127]">
                <Sparkles size={18} />
              </span>
              <span>
                <span className="block text-[9px] font-bold uppercase tracking-[.14em] text-[#8A7868]">
                  Made for moments
                </span>
                <span className="mt-0.5 block text-xs font-bold text-[#265C30] sm:text-sm">
                  Shared with care
                </span>
              </span>
            </div>
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3 rounded-2xl border border-white/70 bg-[#FFFCF8]/95 px-4 py-3 shadow-lg backdrop-blur sm:bottom-5 sm:left-5 sm:right-5 sm:rounded-full sm:px-5 sm:py-3.5">
              <span className="flex min-w-0 items-center gap-2.5 text-sm font-bold text-[#265C30] sm:text-base">
                <LeafIcon size={18} className="shrink-0 text-[#347A39]" />
                <span className="truncate">Made to bring people together</span>
              </span>
              <span className="hidden shrink-0 rounded-full bg-[#FDEEE9] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.12em] text-[#C92127] min-[420px]:inline-flex">
                SpicyVenue
              </span>
            </div>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className="border-b border-[#E9DED2] bg-gradient-to-br from-[#FFF8EF] via-[#FFFCF8] to-[#F3F8EF] py-9 sm:py-14 lg:py-16">
      <Container className="grid min-w-0 items-center gap-7 md:grid-cols-[1fr_.8fr] lg:gap-12">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.2em] text-[#347A39]">
            {eyebrow}
          </p>
          <h1
            className={`${headingFont} mt-4 text-[clamp(2.65rem,5.4vw,5.5rem)] font-bold leading-[.96] text-balance tracking-[-.04em]`}
          >
            {title}
          </h1>
          <p className="mt-4 max-w-xl text-[15px] leading-7 sm:mt-5 sm:text-lg sm:leading-8 text-[#786B60]">
            {description}
          </p>
          {children && (
            <div className="mt-7 flex flex-wrap gap-3">{children}</div>
          )}
        </div>
        <Photo
          src={image}
          alt={
            imageAlt ||
            (typeof title === "string"
              ? title
              : eyebrow || "SpicyVenue food and catering")
          }
          className="aspect-[1.6] rounded-[22px] border-4 border-white shadow-[0_15px_50px_#4A271815] sm:rounded-[30px]"
        />
      </Container>
    </section>
  );
}
