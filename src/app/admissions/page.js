import Image from "next/image";
import { CreditCard, HeartHandshake, Landmark, ShieldPlus } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { Check, CtaBand, PageHero, SectionHeading } from "@/components/Blocks";
import { admissionSteps } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata = {
  title: "Admissions | Dependable Care",
  description: "How moving in to Dependable Care works, what to bring, how care is paid for, and answers to common questions.",
};

const bring = [
  "Photo ID and insurance cards (Medicare, Medicaid, supplemental)",
  "A current medication list, and the medications themselves",
  "Recent doctor's orders and any hospital discharge papers",
  "Power of attorney or guardianship papers, if any",
  "Advance directive or POLST form, if there is one",
  "Clothes, toiletries, and a few familiar things from home",
];

const payment = [
  [CreditCard, "Private pay", "Most families pay a monthly rate directly. We'll give you the exact figure after the assessment."],
  [Landmark, "Medicaid", "Residents who qualify may have care paid for through the state's Medicaid long-term care program. Ask us whether we have a Medicaid bed available."],
  [ShieldPlus, "Long-term care insurance", "Many policies cover adult family homes. We'll help with the paperwork your insurer needs."],
  [HeartHandshake, "Veterans' benefits", "Veterans and surviving spouses may qualify for Aid & Attendance to help with costs."],
];

const faqs = [
  ["How much does it cost?", "It depends on the level of care needed. After we assess your loved one, we give you a single monthly rate in writing, covering room, meals and care. Call us for a current range."],
  ["Can my parent bring their own furniture?", "Yes. A familiar chair, a quilt and photos on the wall make a new room feel like theirs. We'll tell you what fits."],
  ["When can family visit?", `${site.visitingHours}. Call ahead so we can make sure your visit doesn't clash with a meal or an appointment.`],
  ["What happens if care needs increase?", "We review the care plan whenever needs change and talk it through with you. If someone ever needs more than a home like ours can safely give, we'll help you plan the next step well ahead of time."],
  ["Who handles doctor's appointments and prescriptions?", "We do. We coordinate with doctors, home health nurses and the pharmacy, arrange rides to appointments, and let you know what was said."],
  ["How will we know how Mom or Dad is doing?", "Call any time. We'll also call you about anything important: a fall, a change in health, a new prescription."],
  ["Can someone move in straight from the hospital?", "Often, yes. We work with hospital discharge planners and can sometimes arrange a move within a few days when a bed is free."],
  ["Do you take residents with dementia?", "Yes. Our small size, steady routines and familiar faces suit many people living with dementia. We'll talk through their needs during the assessment."],
];

export default function AdmissionsPage() {
  return (
    <>
      <Header />
      <main id="main">
        <PageHero
          variant="panel"
          eyebrow="Admissions"
          title="Moving in, without the guesswork."
          intro="Choosing a care home is usually done in a hurry, often after a fall or a hospital stay. Here is exactly what happens, what to bring, and how care is paid for."
        >
          <div className="on-ink rounded-3xl bg-ink p-8 text-paper sm:p-10">
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-lime">At a glance</p>
            <dl className="mt-6 space-y-5">
              {[
                ["First step", "A phone call, usually 15 minutes"],
                ["Before move-in", "A tour and a care assessment"],
                ["Paying for care", "Private pay, Medicaid, insurance or VA"],
                ["Hospital discharge", "We can often move quickly"],
              ].map(([k, v]) => (
                <div key={k} className="flex flex-wrap justify-between gap-x-6 gap-y-1 border-b border-paper/10 pb-4 last:border-0 last:pb-0">
                  <dt className="text-paper/60">{k}</dt>
                  <dd className="font-bold">{v}</dd>
                </div>
              ))}
            </dl>
            <a href={site.phoneHref} className="mt-8 inline-flex rounded-full bg-lime px-6 py-3 font-bold text-ink hover:bg-paper">
              Call {site.phone}
            </a>
          </div>
        </PageHero>

        {/* Steps */}
        <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
          <SectionHeading eyebrow="The process" title="Four steps, and we guide you through each one." />
          <ol className="relative mt-14 grid gap-10 lg:grid-cols-4 lg:gap-6">
            <span aria-hidden="true" className="absolute left-6 right-6 top-6 hidden h-0.5 bg-line lg:block" />
            {admissionSteps.map(([title, text], i) => (
              <li key={title} className="relative">
                <Reveal delay={i * 100}>
                  <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-ink font-display text-xl text-lime ring-8 ring-mist">
                    {i + 1}
                  </span>
                  <h3 className="mt-6 text-[1.5rem]">{title}</h3>
                  <p className="mt-2 text-ink-soft">{text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </section>

        {/* Paying for care */}
        <section className="on-ink bg-ink text-paper">
          <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
            <SectionHeading
              eyebrow="Paying for care"
              title="Ways families pay."
              intro="Money is often the hardest part of the conversation. We'll be straight with you about costs from the first call."
              light
            />
            <ul className="mt-14 grid gap-px overflow-hidden rounded-3xl bg-paper/10 sm:grid-cols-2 lg:grid-cols-4">
              {payment.map(([Icon, title, text], i) => (
                <li key={title} className="bg-ink p-8">
                  <Reveal delay={i * 90}>
                    <Icon className="h-8 w-8 text-lime" aria-hidden="true" />
                    <h3 className="mt-5 text-[1.5rem]">{title}</h3>
                    <p className="mt-2 text-paper/70">{text}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Bring + FAQ */}
        <section className="mx-auto grid max-w-7xl gap-16 px-5 py-24 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:py-32">
          <div>
            <SectionHeading eyebrow="Move-in day" title="What to bring." intro="Don't worry if you can't find everything. We'll help you track down the rest." />
            <ul className="mt-8 space-y-4">
              {bring.map((item) => (
                <Check key={item}>{item}</Check>
              ))}
            </ul>
            <div className="relative mt-10 aspect-[4/3] overflow-hidden rounded-[2rem]">
              <Image src="/images/bedroom-2.jpg" alt="A bedroom ready for a new resident" fill sizes="(min-width: 1024px) 500px, 100vw" className="object-cover" />
            </div>
          </div>

          <div>
            <SectionHeading eyebrow="Questions" title="What families ask us most." />
            <div className="mt-8 divide-y divide-line overflow-hidden rounded-3xl bg-paper">
              {faqs.map(([q, a], i) => (
                <details key={q} className="group px-6 py-5 sm:px-8" open={i === 0}>
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-lg font-bold [&::-webkit-details-marker]:hidden">
                    {q}
                    <span aria-hidden="true" className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-mist text-xl leading-none text-tide transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-ink-soft">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <CtaBand title="Still have questions?" text="A ten-minute call answers most of them. We'll tell you honestly whether we can help." />
      </main>
      <Footer />
    </>
  );
}
