"use client";
import { useState, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Download,
  Edit3,
  MessageCircle,
  CalendarDays,
  Briefcase,
  House,
  Heart,
  PartyPopper,
  Sparkles,
  ClipboardList,
} from "lucide-react";
import { site } from "@/data/site";
import { Container, headingFont } from "@/components/ui/UI";
const steps = [
  "Occasion",
  "Event details",
  "Food preferences",
  "Service",
  "Contact",
  "Review",
];
const types = [
  ["Corporate", Briefcase],
  ["Hostel", House],
  ["Wedding", Heart],
  ["Birthday", PartyPopper],
  ["Family function", Heart],
  ["Festival", Sparkles],
  ["Other", ClipboardList],
];
const labelClass = "mb-2 block text-sm font-bold";
const fieldClass =
  "w-full min-w-0 rounded-xl border border-[#DCCFC1] bg-white px-3 py-3 text-base sm:px-4 sm:text-sm outline-none transition placeholder:text-[#A49788] focus:border-[#347A39] focus:ring-2 focus:ring-[#347A39]/15";
const initial = {
  event: "",
  date: "",
  location: "",
  guests: "",
  duration: "",
  meal: "Lunch",
  food: "Vegetarian",
  cuisine: "",
  menu: "",
  diet: "",
  service: "Buffet",
  requirements: "",
  name: "",
  phone: "",
  email: "",
  organisation: "",
  notes: "",
};
const titleLabels = {
  event: "Event type",
  date: "Event date",
  location: "Location",
  guests: "Guest count",
  duration: "Duration",
  meal: "Meal schedule",
  food: "Food preference",
  cuisine: "Cuisine",
  menu: "Menu requirements",
  diet: "Dietary requirements",
  service: "Service style",
  requirements: "Service requirements",
  name: "Name",
  phone: "Phone",
  email: "Email",
  organisation: "Organisation",
  notes: "Additional notes",
};
export default function QuoteForm() {
  const params = useSearchParams();
  const [data, setData] = useState(() => ({
    ...initial,
    event: types.some(([t]) => t === params.get("event"))
      ? params.get("event")
      : "",
    guests: /^\d+$/.test(params.get("guests") || "")
      ? params.get("guests")
      : "",
    menu: params.get("dish") || "",
  }));
  const [step, setStep] = useState(0),
    [error, setError] = useState(""),
    [downloaded, setDownloaded] = useState(false);
  const reduce = useReducedMotion();
  const titleRef = useRef(null);
  const today = new Date();
  const todayLocal = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  const update = (key, value) => {
    setData((d) => ({ ...d, [key]: value }));
    setError("");
    setDownloaded(false);
  };
  const go = (n) => {
    setStep(n);
    setError("");
    setTimeout(() => titleRef.current?.focus(), 50);
  };
  function validate() {
    if (step === 0 && !data.event) return "Please choose an event type.";
    if (
      step === 1 &&
      (!data.date ||
        data.date < todayLocal ||
        !data.location.trim() ||
        !Number.isInteger(Number(data.guests)) ||
        Number(data.guests) < 1)
    )
      return "Choose a future or current date, enter a location and valid guest count.";
    if (
      step === 4 &&
      (!data.name.trim() ||
        data.phone.replace(/\D/g, "").length < 7 ||
        !/^\+?[\d\s()-]{7,20}$/.test(data.phone) ||
        !/^\S+@\S+\.\S+$/.test(data.email))
    )
      return "Enter your name, a valid phone number and email address.";
    return "";
  }
  const next = (e) => {
    e.preventDefault();
    const invalid = validate();
    if (invalid) {
      setError(invalid);
      return;
    }
    if (step < 5) go(step + 1);
  };
  const summary =
    "SpicyVenue catering enquiry\n\n" +
    Object.entries(data)
      .filter(([, v]) => v)
      .map(([k, v]) => titleLabels[k] + ": " + v)
      .join("\n");
  const download = () => {
    const url = URL.createObjectURL(
      new Blob([summary], { type: "text/plain;charset=utf-8" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "SpicyVenue-Catering-Enquiry.txt";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 500);
    setDownloaded(true);
  };
  const field = (key, label, props = {}) => (
    <label key={key} className="block min-w-0">
      <span className={labelClass}>{label}</span>
      <input
        className={fieldClass}
        value={data[key]}
        onChange={(e) => update(key, e.target.value)}
        {...props}
      />
    </label>
  );
  const textarea = (key, label, placeholder) => (
    <label className="block min-w-0">
      <span className={labelClass}>{label}</span>
      <textarea
        rows={3}
        className={fieldClass}
        value={data[key]}
        placeholder={placeholder}
        onChange={(e) => update(key, e.target.value)}
      />
    </label>
  );
  const choices = (key, values) => (
    <div className="flex flex-wrap gap-2">
      {values.map((v) => (
        <button
          type="button"
          key={v}
          aria-pressed={data[key] === v}
          onClick={() => update(key, v)}
          className={`rounded-xl border px-3 py-3 text-xs sm:px-4 sm:text-sm font-bold transition ${data[key] === v ? "border-[#347A39] bg-[#EAF5E8] text-[#225C2A]" : "border-[#E9DED2] bg-white hover:border-[#347A39]"}`}
        >
          {v}
        </button>
      ))}
    </div>
  );
  return (
    <section className="py-12 sm:py-16">
      <Container className="grid min-w-0 items-start gap-5 lg:grid-cols-[minmax(220px,260px)_minmax(0,1fr)] lg:gap-7">
        <aside className="rounded-[24px] border border-[#E9DED2] bg-[#FFF8EF] p-3.5 sm:p-5 lg:sticky lg:top-32">
          <ol className="grid grid-cols-3 gap-x-2 gap-y-3 sm:grid-cols-6 lg:grid-cols-1 lg:gap-5">
            {steps.map((s, i) => (
              <li
                key={s}
                className="flex min-w-0 flex-col items-center gap-1.5 text-center lg:flex-row lg:gap-3 lg:text-left"
              >
                <span
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border text-sm font-bold ${i < step ? "border-[#347A39] bg-[#347A39] text-white" : i === step ? "border-[#C92127] bg-[#C92127] text-white" : "border-[#E9DED2] bg-white text-[#786B60]"}`}
                >
                  {i < step ? <Check size={17} /> : i + 1}
                </span>
                <span
                  className={`text-[10px] font-bold leading-tight sm:text-xs lg:text-sm ${i === step ? "text-[#C92127]" : "text-[#786B60]"}`}
                >
                  {s}
                </span>
              </li>
            ))}
          </ol>
          <div className="mt-5 border-t border-[#E9DED2] pt-5 text-xs leading-5 text-[#786B60]">
            No payment or booking is made through this form. Review and share
            your enquiry before discussing a final quotation.
          </div>
        </aside>
        <div className="min-w-0 rounded-[24px] border border-[#E9DED2] bg-white p-4 shadow-[0_12px_50px_#4A271809] sm:p-8">
          <div className="mb-6">
            <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-[#347A39]">
              <span>Step {step + 1} of 6</span>
              <span>{Math.round(((step + 1) / 6) * 100)}%</span>
            </div>
            <svg
              className="mt-2 h-2 w-full"
              viewBox="0 0 600 8"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M4 4H596"
                stroke="#E9DED2"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <motion.path
                d="M4 4H596"
                stroke="#347A39"
                strokeWidth="8"
                strokeLinecap="round"
                initial={false}
                animate={{ pathLength: (step + 1) / 6 }}
                transition={{ duration: reduce ? 0 : 0.35 }}
              />
            </svg>
            <h2
              ref={titleRef}
              tabIndex={-1}
              className={`${headingFont} mt-5 text-4xl font-bold outline-none`}
            >
              {steps[step]}
            </h2>
          </div>
          <form onSubmit={next}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={step}
                initial={reduce ? false : { opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: reduce ? 0 : 0.2 }}
                className="grid gap-5"
              >
                {step === 0 && (
                  <>
                    <p className="text-sm text-[#786B60]">
                      What are we catering for?
                    </p>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                      {types.map(([t, Icon]) => (
                        <button
                          type="button"
                          aria-pressed={data.event === t}
                          key={t}
                          onClick={() => update("event", t)}
                          className={`relative min-w-0 rounded-2xl border p-3 text-left sm:p-5 transition hover:border-[#F47B20] ${data.event === t ? "border-[#C92127] bg-[#FDE8E5]" : "border-[#E9DED2]"}`}
                        >
                          <Icon size={25} className="mb-3 text-[#C92127]" />
                          <span className="text-sm font-bold">{t}</span>
                          {data.event === t && (
                            <Check
                              className="absolute right-3 top-3 text-[#347A39]"
                              size={18}
                            />
                          )}
                        </button>
                      ))}
                    </div>
                  </>
                )}
                {step === 1 && (
                  <>
                    <div className="grid gap-4 sm:grid-cols-2">
                      {field("date", "Event date *", {
                        type: "date",
                        min: todayLocal,
                        required: true,
                      })}
                      {field("guests", "Number of guests *", {
                        type: "number",
                        min: 1,
                        step: 1,
                        placeholder: "e.g. 100",
                        required: true,
                      })}
                      {field("location", "Event location *", {
                        placeholder: "City and venue",
                        required: true,
                      })}
                      {field("duration", "Service duration", {
                        placeholder: "e.g. 4 hours, daily",
                      })}
                    </div>
                    <span className={labelClass}>Meal schedule</span>
                    {choices("meal", [
                      "Breakfast",
                      "Lunch",
                      "Dinner",
                      "Multiple meals",
                      "Recurring",
                    ])}
                  </>
                )}
                {step === 2 && (
                  <>
                    <span className={labelClass}>Food preference</span>
                    {choices("food", ["Vegetarian", "Non-vegetarian", "Mixed"])}
                    {field("cuisine", "Cuisine preference", {
                      placeholder: "e.g. Andhra, South Indian",
                    })}
                    {textarea(
                      "menu",
                      "Menu requirements",
                      "Dishes and combinations you would like",
                    )}
                    {textarea(
                      "diet",
                      "Dietary requirements",
                      "Allergies, special dietary needs, preparation preferences",
                    )}
                  </>
                )}
                {step === 3 && (
                  <>
                    <span className={labelClass}>Preferred service style</span>
                    {choices("service", [
                      "Buffet",
                      "Packed meals",
                      "Traditional serving",
                      "Live food counters",
                      "Regular meal service",
                      "Custom",
                    ])}
                    {textarea(
                      "requirements",
                      "Additional service requirements",
                      "Serving arrangements, venue details, equipment, etc.",
                    )}
                  </>
                )}
                {step === 4 && (
                  <>
                    <div className="grid gap-4 sm:grid-cols-2">
                      {field("name", "Full name *", {
                        required: true,
                        autoComplete: "name",
                      })}
                      {field("phone", "Phone number *", {
                        required: true,
                        type: "tel",
                        autoComplete: "tel",
                      })}
                      {field("email", "Email address *", {
                        required: true,
                        type: "email",
                        autoComplete: "email",
                      })}
                      {field("organisation", "Organisation", {
                        autoComplete: "organization",
                      })}
                    </div>
                    {textarea(
                      "notes",
                      "Additional details",
                      "Anything else we should know?",
                    )}
                  </>
                )}
                {step === 5 && (
                  <>
                    <div className="rounded-xl border border-[#BBD5B5] bg-[#EAF5E8] p-4 text-sm text-[#225C2A]">
                      Your enquiry is ready to review. It has not been submitted
                      to a server.
                    </div>
                    <dl className="grid gap-3 sm:grid-cols-2">
                      {Object.entries(data)
                        .filter(([, v]) => v)
                        .map(([k, v]) => (
                          <div
                            className="rounded-xl border border-[#E9DED2] p-3"
                            key={k}
                          >
                            <dt className="text-xs font-bold text-[#786B60]">
                              {titleLabels[k]}
                            </dt>
                            <dd className="mt-1 break-words text-sm">{v}</dd>
                          </div>
                        ))}
                    </dl>
                    <div className="flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={download}
                        className="flex items-center gap-2 rounded-full bg-[#C92127] px-5 py-3 text-sm font-bold text-white"
                      >
                        <Download size={18} /> Download enquiry
                      </button>
                      {site.whatsapp && (
                        <a
                          target="_blank"
                          rel="noopener noreferrer"
                          href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(summary)}`}
                          className="flex items-center gap-2 rounded-full bg-[#347A39] px-5 py-3 text-sm font-bold text-white"
                        >
                          <MessageCircle size={18} /> Share on WhatsApp
                        </a>
                      )}
                      {site.email && (
                        <a
                          href={`mailto:${site.email}?subject=${encodeURIComponent("SpicyVenue catering enquiry")}&body=${encodeURIComponent(summary)}`}
                          className="rounded-full border border-[#E9DED2] px-5 py-3 text-sm font-bold"
                        >
                          Email enquiry
                        </a>
                      )}
                    </div>
                    {downloaded && (
                      <p
                        role="status"
                        className="flex items-center gap-2 text-sm text-[#347A39]"
                      >
                        <Check size={17} /> Enquiry download prepared. No
                        booking has been made.
                      </p>
                    )}
                    {!site.whatsapp && !site.email && (
                      <p className="text-sm text-[#786B60]">
                        Contact channels are not configured yet. You can save
                        your enquiry as a text file.
                      </p>
                    )}
                  </>
                )}
              </motion.div>
            </AnimatePresence>
            {error && (
              <p
                role="alert"
                className="mt-5 rounded-xl bg-[#FDE8E5] p-3 text-sm text-[#A61920]"
              >
                {error}
              </p>
            )}
            <div className="mt-7 flex items-center justify-between gap-3 border-t border-[#E9DED2] pt-5">
              {step > 0 ? (
                <button
                  type="button"
                  onClick={() => go(step - 1)}
                  className="inline-flex items-center gap-2 rounded-full border border-[#DCCFC1] px-5 py-3 text-sm font-bold"
                >
                  <ArrowLeft size={17} /> Back
                </button>
              ) : (
                <span />
              )}
              {step < 5 ? (
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#C92127] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#A61920]"
                >
                  Continue <ArrowRight size={17} />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => go(0)}
                  className="inline-flex items-center gap-2 rounded-full border border-[#DCCFC1] px-5 py-3 text-sm font-bold"
                >
                  <Edit3 size={17} /> Edit enquiry
                </button>
              )}
            </div>
          </form>
        </div>
      </Container>
    </section>
  );
}
