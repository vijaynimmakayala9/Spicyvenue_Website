"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarDays, ArrowUpRight } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/UI";
import { Reveal } from "@/components/animations/Motion";
export default function QuoteStarter() {
  const router = useRouter(),
    [event, setEvent] = useState("Corporate"),
    [guests, setGuests] = useState("");
  return (
    <section className="border-y border-[#E9DED2] bg-[#FFF8EF] py-12 sm:py-16 lg:py-20">
      <Container className="grid items-center gap-7 md:grid-cols-[1fr_1fr] lg:gap-12">
        <Reveal>
          <SectionHeading
            eyebrow="Make it your own"
            title={
              <>
                A menu made for{" "}
                <span className="text-[#C92127]">your people.</span>
              </>
            }
            description="Tell us what you’re planning and we’ll help you prepare a catering enquiry around your gathering."
          />
        </Reveal>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            router.push(
              "/get-quote?" + new URLSearchParams({ event, guests }).toString(),
            );
          }}
          className="grid min-w-0 gap-4 rounded-[26px] border border-[#E5D8CC] bg-white p-4 shadow-[0_12px_50px_#4A27180C] sm:p-8"
        >
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#EAF5E8] text-[#347A39]">
              <CalendarDays size={25} />
            </div>
            <h3 className="text-xl font-bold">Start planning</h3>
          </div>
          <label className="grid gap-2 text-sm font-bold">
            Event type
            <select
              value={event}
              onChange={(e) => setEvent(e.target.value)}
              className="min-w-0 w-full rounded-xl border border-[#DCCFC1] bg-white p-3 text-base"
            >
              <option>Corporate</option>
              <option>Hostel</option>
              <option>Wedding</option>
              <option>Birthday</option>
              <option>Family function</option>
              <option>Festival</option>
              <option>Other</option>
            </select>
          </label>
          <label className="grid gap-2 text-sm font-bold">
            Estimated guests
            <input
              value={guests}
              type="number"
              min="1"
              step="1"
              onChange={(e) => setGuests(e.target.value)}
              required
              placeholder="e.g. 100"
              className="min-w-0 w-full rounded-xl border border-[#DCCFC1] p-3 text-base"
            />
          </label>
          <button
            type="submit"
            className="mt-2 flex items-center justify-center gap-2 rounded-full bg-[#C92127] px-6 py-4 font-bold text-white transition hover:bg-[#A61920]"
          >
            Continue to enquiry <ArrowUpRight size={18} />
          </button>
        </form>
      </Container>
    </section>
  );
}
