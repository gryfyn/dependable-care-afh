import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { Check, CtaBand, PageHero, SectionHeading } from "@/components/Blocks";
import { site } from "@/lib/site";

export const metadata = {
  title: "About us | Dependable Care",
  description: "Who we are, what we believe about care, and how an adult family home compares with assisted living and nursing homes.",
};

const values = [
  ["Dignity", "Residents are adults with their own history, tastes and opinions. We ask, we listen, and we never talk over them."],
  ["Consistency", "The same faces, the same routines, the same standards on a Sunday night as on a Monday morning."],
  ["Honesty", "If something happens, you hear it from us first. If we can't meet a need, we tell you and help you plan."],
  ["Warmth", "This is their home. It should feel like one: noise from the kitchen, photos on the walls, somebody to talk to."],
];

const compare = [
  ["Residents", "A handful, in one house", "Dozens to hundreds", "Dozens to hundreds"],
  ["Setting", "A family home in a neighborhood", "Apartment building", "Clinical, hospital-like"],
  ["Caregiver to resident ratio", "High; care is personal", "Lower; staff cover many residents", "Varies by shift"],
  ["Same caregivers each day", "Yes", "Often rotating", "Often rotating"],
  ["Meals", "Cooked in the home, eaten together", "Dining hall", "Tray service"],
  ["Typical cost", "Usually lower than a nursing home", "Varies widely", "Highest"],
];

const team = [
  ["Provider & owner", "Lives the day-to-day of the home, oversees every care plan and is the person families call."],
  ["Caregivers", "Trained, background-checked and in the house around the clock, including awake overnight staff."],
  ["Visiting professionals", "Doctors, nurses, hospice teams, therapists and pharmacists who work alongside us."],
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main id="main">
        <PageHero
          variant="split"
          eyebrow="About us"
          title="Small on purpose."
          intro="We keep the home small so every resident is known, not managed. That one decision shapes everything else we do."
          image="/images/couple.jpg"
          alt="An older couple sharing a moment at home"
        />

        <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:py-32">
          <Reveal>
            <SectionHeading
              eyebrow="Our story"
              title={site.founded ? `Caring for families since ${site.founded}.` : "Why we opened our doors."}
            />
            <div className="mt-6 space-y-5 text-[1.08rem] text-ink-soft">
              <p>
                {site.name} began with a simple belief: when someone can no longer live on their own, they still
                deserve a home. Not a room at the end of a long corridor, but a house with a kitchen, a garden and
                people who notice when they&apos;re having a bad day.
              </p>
              <p>
                We care for a small group of adults, many of them in their eighties and nineties, some living with
                dementia, some recovering from a hospital stay, some needing help at the end of life. Each has their
                own room, their own routine and their own care plan.
              </p>
              <p>
                Families tell us the difference is simple: they can call at any hour and speak to someone who knows
                their mom or dad well.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120} className="grid grid-cols-2 gap-4">
            <div className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-[2rem]">
              <Image src="/images/care-activity.jpg" alt="A caregiver helping residents with an activity at the table" fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-[1.5rem]">
              <Image src="/images/resident-portrait.jpg" alt="Smiling older woman" fill sizes="(min-width: 1024px) 280px, 50vw" className="object-cover" />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-[1.5rem]">
              <Image src="/images/cooking.jpg" alt="Family cooking together in a home kitchen" fill sizes="(min-width: 1024px) 280px, 50vw" className="object-cover" />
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

        {/* Comparison */}
        <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
          <SectionHeading
            eyebrow="Choosing care"
            title="How an adult family home compares."
            intro="Every family's situation is different. Here's a plain comparison to help you weigh up the options."
          />
          <div className="mt-12 overflow-x-auto rounded-3xl border border-line bg-paper">
            <table className="w-full min-w-[720px] text-left">
              <caption className="sr-only">Adult family home compared with assisted living and nursing homes</caption>
              <thead>
                <tr className="border-b border-line">
                  <th scope="col" className="p-5 text-sm font-bold uppercase tracking-[0.1em] text-ink-soft"><span className="sr-only">Feature</span></th>
                  <th scope="col" className="bg-ink p-5 font-display text-lg font-normal text-lime">Adult family home</th>
                  <th scope="col" className="p-5 font-display text-lg font-normal">Assisted living</th>
                  <th scope="col" className="p-5 font-display text-lg font-normal">Nursing home</th>
                </tr>
              </thead>
              <tbody>
                {compare.map(([label, afh, al, nh]) => (
                  <tr key={label} className="border-b border-line last:border-0">
                    <th scope="row" className="p-5 font-bold">{label}</th>
                    <td className="bg-tide/8 p-5 font-bold text-tide-deep">{afh}</td>
                    <td className="p-5 text-ink-soft">{al}</td>
                    <td className="p-5 text-ink-soft">{nh}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Team */}
        <section className="bg-paper">
          <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:py-32">
            <Reveal className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
              <Image src="/images/care-nurse.jpg" alt="A caregiver talking with an older woman" fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
            </Reveal>
            <Reveal delay={120}>
              <SectionHeading eyebrow="Our team" title="The people in the house." />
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
                <Check>CPR and first aid trained</Check>
                <Check>Dementia care training</Check>
                <Check>Ongoing annual training</Check>
              </ul>
            </Reveal>
          </div>
        </section>

        <CtaBand title="Meet us in person." text="Come for a tour, meet the caregivers and see a normal day in the house." />
      </main>
      <Footer />
    </>
  );
}
