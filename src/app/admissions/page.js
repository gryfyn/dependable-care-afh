import Image from "next/image";
import { Building2, HeartHandshake, Landmark, Wallet } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { Check, CtaBand, PageHero, SectionHeading } from "@/components/Blocks";
import { admissionSteps } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata = {
  title: "Referrals & admissions | Dependable Care",
  description: "How to refer someone to Dependable Care residential treatment facility, what to include in a referral packet, funding, and common questions.",
};

const packet = [
  "Referral form or cover letter with contact details for the referral source",
  "Recent psychiatric evaluation and diagnosis",
  "Current medication list and prescriber contact",
  "Recent history and physical, and TB screening",
  "Recent progress or discharge notes",
  "Legal status, if any (for example civil commitment or court conditions)",
  "Insurance card and ID, if available",
];

const funding = [
  [Landmark, "Oregon Health Plan (Medicaid)", "Most residents' treatment and services are covered through the Oregon Health Plan, arranged with their coordinated care organization or county."],
  [Building2, "County and program funding", "Placements may be arranged through county community mental health programs and state programs."],
  [Wallet, "Room and board", "Residents usually contribute toward room and board from their income, such as SSI or SSDI. We'll explain the amount before admission."],
  [HeartHandshake, "Private pay", "Private pay may be available. Call us to discuss."],
];

const faqs = [
  ["Who can make a referral?", "Case managers, hospital social workers, community mental health programs, care coordinators, families and individuals themselves. Most referrals come through a treatment team."],
  ["How long do residents stay?", "It depends on each person's needs and goals. Stays are reviewed regularly with the resident and their team, always working toward the next, more independent setting."],
  ["Can residents leave the facility?", "Residents take part in community outings, appointments and activities. Time away is planned in line with each person's treatment plan and any legal requirements."],
  ["Can family visit?", `Yes. Family involvement is encouraged when the resident wants it. ${site.visitingHours}.`],
  ["Do you accept people with co-occurring substance use?", "Often, yes, when the person is working on recovery. We'll talk through each situation during screening."],
  ["What if someone is in crisis?", "Staff follow each resident's safety plan and work with crisis services. In an emergency we call 911. Anyone can call or text 988 for the Suicide & Crisis Lifeline."],
  ["What happens at discharge?", "We plan discharge with the resident and their team well ahead of time, and coordinate with the next provider so support carries on."],
  ["Do you have an opening now?", "Openings change often. Call us for current availability."],
];

export default function AdmissionsPage() {
  return (
    <>
      <Header />
      <main id="main">
        <PageHero
          variant="panel"
          eyebrow="Referrals"
          title="Making a referral."
          intro="We work closely with case managers, hospital teams, community mental health programs and families. Here's how referrals work, what to send, and how placements are funded."
        >
          <div className="on-ink rounded-3xl bg-ink p-8 text-paper sm:p-10">
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-lime">For referral partners</p>
            <dl className="mt-6 space-y-5">
              {[
                ["First step", "Call us to check availability"],
                ["Then", "Send the referral packet securely"],
                ["Screening", "We review it and talk with you"],
                ["Funding", "Oregon Health Plan, county or private pay"],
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
          <SectionHeading eyebrow="The process" title="From referral to admission, in four steps." />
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

        {/* Funding */}
        <section className="on-ink bg-ink text-paper">
          <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
            <SectionHeading
              eyebrow="Funding"
              title="How placements are paid for."
              intro="We'll confirm funding with you during screening, so there are no surprises for the resident."
              light
            />
            <ul className="mt-14 grid gap-px overflow-hidden rounded-3xl bg-paper/10 sm:grid-cols-2 lg:grid-cols-4">
              {funding.map(([Icon, title, text], i) => (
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

        {/* Packet + FAQ */}
        <section className="mx-auto grid max-w-7xl gap-16 px-5 py-24 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:py-32">
          <div>
            <SectionHeading
              eyebrow="Referral packet"
              title="What to send."
              intro="Send what you have. We'll let you know if anything else is needed. Please send records by fax or secure email, never through the website form."
            />
            <ul className="mt-8 space-y-4">
              {packet.map((item) => (
                <Check key={item}>{item}</Check>
              ))}
            </ul>
            <div className="relative mt-10 aspect-[4/3] overflow-hidden rounded-[2rem]">
              <Image src="/images/reflection.jpg" alt="A person holding a mug by a window" fill sizes="(min-width: 1024px) 500px, 100vw" className="object-cover" />
            </div>
          </div>

          <div>
            <SectionHeading eyebrow="Questions" title="What people ask us most." />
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

        <CtaBand title="Ready to talk about a referral?" text="Call us to check current openings and we'll walk you through the next steps." />
      </main>
      <Footer />
    </>
  );
}
