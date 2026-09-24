import { serviceSchemas, breadcrumb, pageMetadata } from "@/lib/seo";
import { serviceGroups } from "@/lib/content";
import JsonLd from "@/components/JsonLd";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import ServicesTabs from "@/components/ServicesTabs";
import { Check, CtaBand, PageHero, SectionHeading } from "@/components/Blocks";

export const metadata = pageMetadata("Residential Mental Health Services", "Explore residential mental health treatment in Oregon, including medication management, daily support, life skills and transition planning for adult residents.", "/services");

const included = [
  "Furnished room and shared living spaces",
  "Three meals a day, plus snacks",
  "Awake staff 24 hours a day",
  "Medication administration and records",
  "Individual treatment plan",
  "Skills groups and one-to-one support",
  "Help getting to appointments",
  "Community outings and activities",
];

const phases = [
  ["Settle and stabilize", "The first weeks focus on safety, routine, medications and getting to know each resident and their goals."],
  ["Build skills", "Residents practice daily living skills, take part in groups and take on more responsibility at their own pace."],
  ["Plan the move", "Together with the treatment team, we prepare for the next setting and make sure support continues after discharge."],
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={[breadcrumb("/services"), ...serviceSchemas(serviceGroups)]} />
      <Header />
      <main id="main">
        <PageHero
          eyebrow="Treatment & services"
          title="Support for every part of recovery."
          intro="From 24-hour support and medication management to cooking, budgeting and planning a move, each resident's services follow their own treatment plan."
          image="/images/group-session.jpg"
          alt="A small group meeting in a bright room"
        />

        <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-28">
          <SectionHeading eyebrow="What we provide" title="Choose an area to see the detail." />
          <div className="mt-12">
            <ServicesTabs />
          </div>
        </section>

        {/* Phases */}
        <section className="bg-paper">
          <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
            <SectionHeading
              eyebrow="A resident's stay"
              title="Three stages, at each person's own pace."
              intro="Length of stay depends on each person's needs and goals. Progress is reviewed regularly with the resident and their team."
            />
            <ol className="mt-14 grid gap-6 md:grid-cols-3">
              {phases.map(([title, text], i) => (
                <li key={title}>
                  <Reveal delay={i * 100} className="h-full rounded-3xl bg-mist p-8">
                    <div className="flex gap-1.5" aria-hidden="true">
                      {[0, 1, 2].map((d) => (
                        <span key={d} className={`h-2 w-10 rounded-full ${d <= i ? "bg-tide" : "bg-line"}`} />
                      ))}
                    </div>
                    <p className="mt-6 text-sm font-bold uppercase tracking-[0.12em] text-ink-soft">Stage {i + 1}</p>
                    <h3 className="mt-1 text-[1.7rem]">{title}</h3>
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
            <SectionHeading eyebrow="Included" title="What every resident receives." />
            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
              {included.map((item) => (
                <Check key={item}>{item}</Check>
              ))}
            </ul>
            <p className="mt-8 text-sm text-ink-soft">
              Therapy, psychiatric and medical care are provided by each resident&apos;s own providers. We coordinate
              with them and help residents get to appointments.
            </p>
          </Reveal>
          <Reveal delay={120} className="grid grid-cols-2 gap-4">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[1.5rem]">
              <Image src="/images/journaling.jpg" alt="A person writing in a journal" fill sizes="(min-width: 1024px) 280px, 50vw" className="object-cover" />
            </div>
            <div className="relative mt-12 aspect-[3/4] overflow-hidden rounded-[1.5rem]">
              <Image src="/images/gardening.jpg" alt="Hands planting in a garden bed" fill sizes="(min-width: 1024px) 280px, 50vw" className="object-cover" />
            </div>
          </Reveal>
        </section>

        <CtaBand title="Not sure if residential treatment is the right level of care?" text="Call us. We'll talk it through with you and be honest about whether we're the right fit." />
      </main>
      <Footer />
    </>
  );
}
