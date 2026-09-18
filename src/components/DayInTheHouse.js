"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";

// A typical day, in the order it happens. `from` is the hour (24h) each part begins.
const day = [
  { from: 6, time: "6:30 am", title: "Slow mornings", text: "Help with washing, dressing and getting ready, at each person's own pace. Nobody is woken to fit a schedule." },
  { from: 8, time: "8:00 am", title: "Breakfast and morning medications", text: "Cooked in the kitchen and eaten at the dining table. Medications are given and recorded at the same time every day." },
  { from: 10, time: "10:00 am", title: "Out to the garden", text: "Weather permitting, a walk round the back garden or time on the patio. Indoors, there's music, puzzles and conversation." },
  { from: 12, time: "12:30 pm", title: "Lunch together", text: "Home-style meals, planned around diets, allergies and what people actually like to eat." },
  { from: 14, time: "2:00 pm", title: "Rest, visits, appointments", text: "A quiet afternoon. Families drop by, and we handle transport and notes for doctor's visits." },
  { from: 17, time: "5:30 pm", title: "Supper and evening medications", text: "The last meal of the day, then TV, phone calls home, or an early night." },
  { from: 20, time: "8:30 pm", title: "Settling in", text: "Help getting ready for bed. Lights go down when each resident is ready." },
  { from: 22, time: "Overnight", title: "Someone is always awake", text: "Caregivers are in the house through the night for turns, toileting and anything that comes up." },
];

function slotFor(hour) {
  let index = day.length - 1;
  for (let i = 0; i < day.length; i++) {
    if (hour >= day[i].from) index = i;
  }
  // Midnight to 6am is still "overnight".
  return hour < day[0].from ? day.length - 1 : index;
}

export default function DayInTheHouse() {
  const [now, setNow] = useState(null);

  useEffect(() => {
    const read = () => {
      const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: site.timezone,
        hour: "numeric",
        minute: "2-digit",
        hourCycle: "h23",
      }).formatToParts(new Date());
      const hour = Number(parts.find((p) => p.type === "hour").value);
      const label = new Intl.DateTimeFormat("en-US", {
        timeZone: site.timezone,
        hour: "numeric",
        minute: "2-digit",
      }).format(new Date());
      setNow({ index: slotFor(hour), label: label.toLowerCase() });
    };
    read();
    const id = setInterval(read, 60_000);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="day" className="on-ink bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-lime">A day here</p>
            <h2 className="mt-4 text-[clamp(2.2rem,5vw,3.6rem)] leading-[1.05]">
              What a day in the house looks like.
            </h2>
          </div>
          <p className="max-w-lg text-paper/70">
            Families usually want to know one thing: what will my mother's or father's day actually be like? This
            is a typical one. Times move for each resident; nobody is held to a timetable.
          </p>
        </div>

        <p className="mt-12 min-h-[1.65em] text-paper/80" aria-live="polite">
          {now && (
            <>
              It&apos;s <span className="font-bold text-lime">{now.label}</span> at the house right now. Around
              this time: <span className="font-bold text-paper">{day[now.index].title.toLowerCase()}</span>.
            </>
          )}
        </p>

        <ol className="mt-8 grid gap-px overflow-hidden rounded-2xl bg-paper/10 sm:grid-cols-2 lg:grid-cols-4">
          {day.map((slot, i) => {
            const current = now?.index === i;
            return (
              <li
                key={slot.time}
                aria-current={current ? "time" : undefined}
                className={`relative p-6 transition-colors lg:p-7 ${current ? "bg-lime text-ink" : "bg-ink"}`}
              >
                <p className={`text-sm font-bold tracking-wide ${current ? "text-ink" : "text-lime"}`}>
                  {slot.time}
                  {current && <span className="ml-2 rounded-full bg-ink px-2 py-0.5 text-xs text-lime">Now</span>}
                </p>
                <h3 className="mt-3 text-[1.35rem] leading-snug">{slot.title}</h3>
                <p className={`mt-2 text-[0.97rem] ${current ? "text-ink/80" : "text-paper/65"}`}>{slot.text}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
