import { breadcrumb, pageMetadata } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { Check, CtaBand, PageHero, SectionHeading } from "@/components/Blocks";
import { site } from "@/lib/site";

export const metadata = pageMetadata("About Our Adult Mental Health RTF", "Learn about Dependable Care, an Oregon residential treatment facility (RTF) supporting adults with mental illness through recovery-focused care and life skills.", "/about");

const values = [
  ["Dignity", "Residents are adults making their own choices. We listen, we explain, and we never talk down to anyone."],
  ["Recovery", "We believe people get better. Every plan is built around a person's own goals and strengths, not just their diagnosis."],
  ["Safety", "Calm, predictable routines, trained staff on site 24 hours a day and clear plans for difficult moments."],
  ["Trauma-informed care", "Many residents have been through a lot. We work to build trust, offer choice and avoid re-traumatizing anyone."],
];

const serve = [
  "Adults 18 and over living with a serious mental illness",
  "People stepping down from a psychiatric hospital or acute care unit",
  "People who need a stable place to live while treatment settles",
  "People with co-occurring substance use who are working on recovery",
  "People working toward supported housing or living on their own",
];

const compare = [
  ["Setting", "Home-like residential building", "Hospital ward", "Own apartment or shared house"],
  ["Staff on site", "Awake 24/7", "Nursing and medical staff 24/7", "Visiting staff, not always on site"],
  ["Medication support", "Given and recorded by staff", "Given by nurses", "Mostly self-managed"],
  ["Daily structure", "Routine, groups and skills practice", "Clinical schedule", "Resident sets own routine"],
  ["Community access", "Regular outings and appointments", "Very limited", "Full"],
  ["Typical goal", "Stabilize, build skills, move on", "Treat an acute crisis", "Live as independently as possible"],
];

const team = [
  ["Program leadership", "Oversees the program, each resident's treatment plan, and our work with referral partners."],
  ["Residential staff", "Trained, background-checked and on site around the clock. They give medications, run groups and teach daily living skills."],
  ["Treatment partners", "Case managers, therapists, psychiatric prescribers, nurses and peer support specialists who work alongside us."],
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumb("/about")} />
      <Header />
      <main id="main">
        <PageHero
          variant="split"
          eyebrow="About us"
          title="Recovery is possible. We help build it."
          intro={`${site.name} gives adults living with mental illness a safe, structured place to stabilize, learn the skills for everyday life, and plan the next step.`}
          image="/images/peer-support.jpg"
          alt="Two people talking together on a bench outdoors"
        />

        <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:py-32">
          <Reveal>
            <SectionHeading
              eyebrow="Our approach"
              title={site.founded ? `Supporting recovery since ${site.founded}.` : "Structure, skills and respect."}
            />
            <div className="mt-6 space-y-5 text-[1.08rem] text-ink-soft">
              <p>
                Leaving a hospital, or coming through a crisis, is a fragile time. What most people need is a steady
                place to land: somewhere safe, with people on hand day and night, and a routine that makes each day a
                little easier than the last.
              </p>
              <p>
                At {site.name}, every resident has an individual treatment plan, built with them and their treatment
                team. Staff help with medications and daily routines, run skills groups, and make time for one-to-one
                support. Residents practice cooking, budgeting and getting to appointments, the things that make
                independent living work.
              </p>
              <p>
                From the first day, we plan for what comes next, whether that&apos;s supported housing, an apartment
                or another community setting.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120} className="grid grid-cols-2 gap-4">
            <div className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-[2rem]">
              <Image src="/images/group-session.jpg" alt="A small group meeting in a bright room" fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-[1.5rem]">
              <Image src="/images/resident-man.jpg" alt="A smiling young man" fill sizes="(min-width: 1024px) 280px, 50vw" className="object-cover" />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-[1.5rem]">
              <Image src="/images/art.jpg" alt="Painting with watercolors" fill sizes="(min-width: 1024px) 280px, 50vw" className="object-cover" />
            </div>
          </Reveal>
        </section>

        {/* Values */}
        <section className="on-ink bg-ink text-paper">
          <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
            <SectionHeading eyebrow="What we believe" title="Four things we hold ourselves to." light />
            <ul className="mt-14 grid gap-px overflow-hidden rounded-3xl bg-paper/10 sm:grid-cols-2 lg:grid-cols-4">
              {values.map(([title, text], i) => (
                <li key={title} className="bg-ink p-8">
                  <Reveal delay={i * 90}>
                    <h3 className="text-[1.7rem] text-lime">{title}</h3>
                    <p className="mt-3 text-paper/70">{text}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Who we serve */}
        <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:py-32">
          <Reveal>
            <SectionHeading
              eyebrow="Who we serve"
              title="Adults who need more support than living alone allows."
              intro="Every referral is looked at individually. If we're not the right fit, we'll say so and help point you elsewhere."
            />
            <ul className="mt-8 space-y-4 text-[1.05rem]">
              {serve.map((s) => (
                <Check key={s}>{s}</Check>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={120} className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
            <Image src="/images/resident-woman.jpg" alt="A young woman smiling outdoors" fill sizes="(min-width: 1024px) 500px, 100vw" className="object-cover" />
          </Reveal>
        </section>

        {/* Comparison */}
        <section className="bg-paper">
          <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
            <SectionHeading
              eyebrow="Levels of care"
              title="Where residential treatment fits."
              intro="Residential treatment sits between hospital care and living in the community. Here's how the settings compare."
            />
            <div className="mt-12 overflow-x-auto rounded-3xl border border-line bg-paper">
              <table className="w-full min-w-[760px] text-left">
                <caption className="sr-only">Residential treatment compared with psychiatric hospital and supported housing</caption>
                <thead>
                  <tr className="border-b border-line">
                    <th scope="col" className="p-5"><span className="sr-only">Feature</span></th>
                    <th scope="col" className="p-5 font-display text-lg font-normal">Psychiatric hospital</th>
                    <th scope="col" className="bg-ink p-5 font-display text-lg font-normal text-lime">Residential treatment</th>
                    <th scope="col" className="p-5 font-display text-lg font-normal">Supported housing</th>
                  </tr>
                </thead>
                <tbody>
                  {compare.map(([label, rtf, hosp, housing]) => (
                    <tr key={label} className="border-b border-line last:border-0">
                      <th scope="row" className="p-5 font-bold">{label}</th>
                      <td className="p-5 text-ink-soft">{hosp}</td>
                      <td className="bg-tide/8 p-5 font-bold text-tide-deep">{rtf}</td>
                      <td className="p-5 text-ink-soft">{housing}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:py-32">
          <Reveal className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
            <Image src="/images/one-to-one.jpg" alt="A staff member meeting one-to-one with a resident" fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
          </Reveal>
          <Reveal delay={120}>
            <SectionHeading eyebrow="Our team" title="The people behind the program." />
            <ul className="mt-10 space-y-8">
              {team.map(([title, text]) => (
                <li key={title} className="border-l-4 border-tide pl-6">
                  <h3 className="text-[1.5rem]">{title}</h3>
                  <p className="mt-2 text-ink-soft">{text}</p>
                </li>
              ))}
            </ul>
            <ul className="mt-10 grid gap-3 sm:grid-cols-2">
              <Check>State background checks</Check>
              <Check>CPR and first aid certified</Check>
              <Check>Medication administration training</Check>
              <Check>De-escalation and crisis training</Check>
            </ul>
          </Reveal>
        </section>

        <CtaBand title="Want to know more about our program?" text="Call us, or visit with a resident or client you're working with." />
      </main>
      <Footer />
    </>
  );
}
