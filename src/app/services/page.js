import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import ServicesTabs from "@/components/ServicesTabs";
import { Check, CtaBand, PageHero, SectionHeading } from "@/components/Blocks";

export const metadata = {
  title: "Care & services | Dependable Care",
  description: "Personal care, medication management, memory care, home-cooked meals, activities and hospice support at Dependable Care.",
};

const included = [
  "Private or shared furnished room",
  "Three meals a day, plus snacks",
  "Help with bathing, dressing and toileting",
  "Medication management",
  "Laundry and housekeeping",
  "Utilities, Wi-Fi and cable TV",
  "Daily activities",
  "24-hour awake caregivers",
];

const careLevels = [
  ["Some help", "Independent in most things, but needs reminders, medication help, meals and someone nearby."],
  ["Hands-on help", "Needs help with several daily tasks such as bathing, dressing, toileting or getting around."],
  ["Full care", "Relies on caregivers for most or all daily tasks, including two-person transfers, dementia or end-of-life care."],
];

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main id="main">
        <PageHero
          eyebrow="Care & services"
          title="Care that fits the person."
          intro="From a little help in the mornings to full care at the end of life, we shape support around each resident, and change it as their needs change."
          image="/images/care-checkup.jpg"
          alt="A caregiver checking an older woman's blood pressure"
        />

        <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-28">
          <SectionHeading eyebrow="What we do" title="Choose a type of care to see the detail." />
          <div className="mt-12">
            <ServicesTabs />
          </div>
        </section>

        {/* Care levels */}
        <section className="bg-paper">
          <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
            <SectionHeading
              eyebrow="Levels of care"
              title="However much help they need."
              intro="We assess each resident before move-in and agree the level of care with the family. Your monthly rate reflects that level, with no surprise charges."
            />
            <ol className="mt-14 grid gap-6 md:grid-cols-3">
              {careLevels.map(([title, text], i) => (
                <li key={title}>
                  <Reveal delay={i * 100} className="h-full rounded-3xl bg-mist p-8">
                    <div className="flex gap-1.5" aria-hidden="true">
                      {[0, 1, 2].map((d) => (
                        <span key={d} className={`h-2 w-10 rounded-full ${d <= i ? "bg-tide" : "bg-line"}`} />
                      ))}
                    </div>
                    <h3 className="mt-6 text-[1.7rem]">{title}</h3>
                    <p className="mt-3 text-ink-soft">{text}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Included */}
        <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:py-32">
          <Reveal>
            <SectionHeading eyebrow="What's included" title="One monthly rate covers the essentials." />
            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
              {included.map((item) => (
                <Check key={item}>{item}</Check>
              ))}
            </ul>
            <p className="mt-8 text-sm text-ink-soft">
              Prescriptions, personal items, hair appointments and outside medical services are billed separately by
              their providers.
            </p>
          </Reveal>
          <Reveal delay={120} className="grid grid-cols-2 gap-4">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[1.5rem]">
              <Image src="/images/medication.jpg" alt="A weekly pill organizer" fill sizes="(min-width: 1024px) 280px, 50vw" className="object-cover" />
            </div>
            <div className="relative mt-12 aspect-[3/4] overflow-hidden rounded-[1.5rem]">
              <Image src="/images/garden-walk.jpg" alt="Two older people walking along a garden path" fill sizes="(min-width: 1024px) 280px, 50vw" className="object-cover" />
            </div>
          </Reveal>
        </section>

        <CtaBand title="Not sure what level of care is needed?" text="Call us. We'll talk it through and tell you honestly whether we're the right fit." />
      </main>
      <Footer />
    </>
  );
}
