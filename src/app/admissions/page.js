import Link from "next/link";
import { Phone } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";

export const metadata = {
  title: "Admissions | Dependable Care",
  description: "How moving in to Dependable Care works, what to bring, how care is paid for, and answers to common questions.",
};

const steps = [
  ["Call us", "We'll ask about health, mobility, memory, daily routines and what worries you most. If we're not the right home, we'll say so and suggest where to look."],
  ["Visit the house", "Walk through the rooms, meet the caregivers, and bring your questions. Bring your loved one too if they're able."],
  ["Assessment and care plan", "We meet the future resident and review their records. Together we write a care plan covering routines, medications, diet and what matters to them."],
  ["Move-in day", "We help set up the room with their own furniture and photos, and call you in the first few days to tell you how things are going."],
];

const bring = [
  "Photo ID and insurance cards (Medicare, Medicaid, supplemental)",
  "A current medication list, and the medications themselves",
  "Recent doctor's orders and any hospital discharge papers",
  "Power of attorney or guardianship papers, if any",
  "Advance directive or POLST form, if there is one",
  "Clothes, toiletries, and a few familiar things from home",
];

const faqs = [
  [
    "How is care paid for?",
    "Many families pay privately. Some residents qualify for state Medicaid programs that cover care in an adult family home, and some long-term care insurance policies pay too. Call us and we'll talk through your situation.",
  ],
  [
    "Can my parent bring their own furniture?",
    "Yes. A familiar chair, a quilt and photos on the wall make a new room feel like theirs. We'll tell you what fits.",
  ],
  [
    "When can family visit?",
    `${site.visitingHours}. Call ahead so we can make sure your visit doesn't clash with a meal or an appointment.`,
  ],
  [
    "What happens if care needs increase?",
    "We review the care plan whenever needs change and talk it through with you. If someone ever needs more than a home like ours can safely give, we'll help you plan the next step well ahead of time.",
  ],
  [
    "Who handles doctor's appointments and prescriptions?",
    "We do. We coordinate with doctors, home health nurses and the pharmacy, arrange rides to appointments, and let you know what was said.",
  ],
  [
    "How will we know how Mom or Dad is doing?",
    "Call any time. We'll also call you about anything important: a fall, a change in health, a new prescription.",
  ],
];

export default function AdmissionsPage() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="mx-auto max-w-6xl px-5 pb-16 pt-14 sm:px-8 lg:pb-20 lg:pt-20">
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-tide">Admissions</p>
          <h1 className="mt-5 max-w-3xl text-[clamp(2.6rem,6.5vw,4.6rem)] leading-[1.02]">
            Moving in, without the guesswork.
          </h1>
          <p className="mt-6 max-w-2xl text-[1.15rem] text-ink-soft">
            Choosing a care home is usually done in a hurry, often after a fall or a hospital stay. Here is exactly
            what happens, what to bring, and the questions families ask us most.
          </p>
        </section>

        <section className="border-y border-line bg-paper">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
            <h2 className="text-[clamp(1.8rem,3.6vw,2.6rem)]">The steps</h2>
            <ol className="mt-10 space-y-0">
              {steps.map(([title, text], i) => (
                <li key={title} className="grid gap-4 border-t border-line py-7 sm:grid-cols-[4rem_1fr_1.4fr] sm:gap-8">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink font-display text-lg text-lime">
                    {i + 1}
                  </span>
                  <h3 className="text-[1.45rem] leading-snug">{title}</h3>
                  <p className="text-ink-soft">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-14 px-5 py-16 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:py-24">
          <div>
            <h2 className="text-[clamp(1.8rem,3.6vw,2.6rem)]">What to bring</h2>
            <p className="mt-3 text-ink-soft">Don&apos;t worry if you can&apos;t find everything. We&apos;ll help you track down the rest.</p>
            <ul className="mt-8 space-y-4">
              {bring.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-tide" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[clamp(1.8rem,3.6vw,2.6rem)]">Common questions</h2>
            <div className="mt-8 divide-y divide-line border-y border-line">
              {faqs.map(([q, a]) => (
                <details key={q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-lg font-bold [&::-webkit-details-marker]:hidden">
                    {q}
                    <span aria-hidden="true" className="mt-1 text-2xl leading-none text-tide transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-ink-soft">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="on-ink bg-ink text-paper">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-5 py-16 sm:px-8 md:flex-row md:items-center">
            <div>
              <h2 className="text-[clamp(1.8rem,3.6vw,2.6rem)]">Still have questions?</h2>
              <p className="mt-2 text-paper/70">A ten-minute call answers most of them.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={site.phoneHref}
                className="inline-flex items-center gap-2 rounded-full bg-lime px-7 py-4 font-bold text-ink hover:bg-paper"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                Call {site.phone}
              </a>
              <Link href="/#visit" className="inline-flex items-center rounded-full border-2 border-paper/25 px-7 py-4 font-bold hover:border-paper/60">
                Book a visit
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
