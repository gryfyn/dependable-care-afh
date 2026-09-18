import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DayInTheHouse from "@/components/DayInTheHouse";
import Reveal from "@/components/Reveal";
import { Check, CtaBand, Eyebrow, SectionHeading } from "@/components/Blocks";
import { admissionSteps, serviceGroups } from "@/lib/content";
import { site } from "@/lib/site";

const promises = [
  ["Awake caregivers, day and night", "Someone is always up and in the house, including overnight."],
  ["A written care plan for everyone", "Made with the resident and family, and updated as needs change."],
  ["Home-cooked meals", "Three meals a day from our own kitchen, eaten together at one table."],
  ["Family always welcome", "Visit, call, or join us for a birthday. You'll always know how they're doing."],
];

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main">
        {/* Hero */}
        <section className="on-ink relative overflow-hidden bg-ink text-paper">
          <Image
            src="/images/hero-caregiver.jpg"
            alt="A caregiver and an older woman smiling together at home"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[70%_center]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(95deg,rgba(15,51,64,0.96)_0%,rgba(15,51,64,0.86)_38%,rgba(15,51,64,0.25)_75%,rgba(15,51,64,0.1)_100%)]" />
          <div className="relative mx-auto grid min-h-[min(88vh,820px)] max-w-7xl content-center px-5 py-24 sm:px-8">
            <div className="rise max-w-2xl">
              <Eyebrow light>{site.kind}</Eyebrow>
              <h1 className="mt-6 text-[clamp(3.1rem,8vw,6.2rem)] leading-[0.96]">
                A house,
                <br />
                <span className="text-lime">not a facility.</span>
              </h1>
              <p className="mt-7 max-w-xl text-[1.2rem] text-paper/85">
                At {site.name}, a few residents share a real home. Caregivers are there day and night, and they know
                each person by name, by habit and by how they take their coffee.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-lime px-8 py-4 font-bold text-ink hover:bg-paper">
                  Book a tour
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>
                <a href={site.phoneHref} className="inline-flex items-center gap-2 rounded-full border-2 border-paper/35 px-8 py-4 font-bold hover:border-paper">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  {site.phone}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Promise strip */}
        <section className="relative z-10 mx-auto -mt-14 max-w-7xl px-5 sm:px-8">
          <ul className="grid gap-px overflow-hidden rounded-3xl bg-line shadow-[0_30px_60px_-30px_rgba(15,51,64,0.35)] sm:grid-cols-2 lg:grid-cols-4">
            {promises.map(([title, text]) => (
              <li key={title} className="bg-paper p-6 lg:p-7">
                <p className="font-display text-[1.25rem] leading-snug">{title}</p>
                <p className="mt-2 text-[0.97rem] text-ink-soft">{text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* What an adult family home is */}
        <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:py-32">
          <Reveal className="relative">
            <div className="relative aspect-[4/5] w-[82%] overflow-hidden rounded-[2rem]">
              <Image src="/images/house-exterior.jpg" alt="Craftsman-style house with a front porch" fill sizes="(min-width: 1024px) 480px, 80vw" className="object-cover" />
            </div>
            <div className="absolute bottom-[-8%] right-0 aspect-square w-[48%] overflow-hidden rounded-[1.5rem] border-8 border-mist">
              <Image src="/images/living-room.jpg" alt="Bright living room" fill sizes="(min-width: 1024px) 300px, 45vw" className="object-cover" />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <SectionHeading
              eyebrow="What we are"
              title="Care in a home, not a building full of hallways."
              intro="An adult family home is a licensed residential home where a small number of adults live together and get the care they need, with staff on hand around the clock."
            />
            <ul className="mt-8 space-y-4 text-[1.05rem]">
              <Check>Only a handful of residents, so nobody gets lost in the crowd.</Check>
              <Check>The same caregivers every week, who learn each person&apos;s habits and moods.</Check>
              <Check>Real bedrooms, a living room, a kitchen and a garden: the rhythms of home.</Check>
              <Check>Often a fraction of the cost of a nursing home, with far more one-to-one time.</Check>
            </ul>
            <Link href="/about" className="mt-9 inline-flex items-center gap-2 font-bold text-tide hover:text-tide-deep">
              More about us <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </section>

        {/* Services preview */}
        <section className="bg-paper">
          <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading eyebrow="Care & services" title="Everything they need, under one roof." />
              <Link href="/services" className="inline-flex items-center gap-2 rounded-full border-2 border-line px-6 py-3 font-bold hover:border-tide">
                All services <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {serviceGroups.map((g, i) => (
                <li key={g.id}>
                  <Reveal delay={(i % 3) * 90} className="h-full">
                    <Link href={`/services#${g.id}`} className="group flex h-full flex-col overflow-hidden rounded-3xl bg-mist transition-shadow hover:shadow-[0_25px_50px_-25px_rgba(15,51,64,0.4)]">
                      <div className="relative aspect-[16/10] overflow-hidden">
                        <Image src={g.image} alt="" fill sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                      </div>
                      <div className="flex flex-1 flex-col p-7">
                        <h3 className="text-[1.5rem]">{g.title}</h3>
                        <p className="mt-2 flex-1 text-ink-soft">{g.summary}</p>
                        <span className="mt-5 inline-flex items-center gap-2 font-bold text-tide">
                          Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                        </span>
                      </div>
                    </Link>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <DayInTheHouse />

        {/* Our home preview */}
        <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <Reveal>
              <SectionHeading
                eyebrow="Our home"
                title="Bright rooms, a big kitchen, a garden out back."
                intro="Private bedrooms residents can make their own, shared rooms for meals and company, and accessible bathrooms throughout."
              />
              <Link href="/our-home" className="mt-9 inline-flex items-center gap-2 rounded-full bg-tide px-7 py-4 font-bold text-paper hover:bg-tide-deep">
                Take the photo tour <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
            </Reveal>
            <Reveal delay={120} className="grid grid-cols-6 grid-rows-[200px_200px] gap-3 sm:grid-rows-[240px_240px] sm:gap-4">
              {[
                ["/images/bedroom.jpg", "Private bedroom", "col-span-4 row-span-1"],
                ["/images/garden.jpg", "Back garden", "col-span-2 row-span-2"],
                ["/images/dining-room.jpg", "Dining room", "col-span-2 row-span-1"],
                ["/images/kitchen.jpg", "Kitchen", "col-span-2 row-span-1"],
              ].map(([src, label, span]) => (
                <div key={src} className={`relative overflow-hidden rounded-2xl ${span}`}>
                  <Image src={src} alt={label} fill sizes="(min-width: 1024px) 400px, 60vw" className="object-cover" />
                  <span className="absolute bottom-3 left-3 rounded-full bg-paper/90 px-3 py-1 text-sm font-bold">{label}</span>
                </div>
              ))}
            </Reveal>
          </div>
        </section>

        {/* Testimonials — only rendered once real ones are supplied */}
        {site.testimonials.length > 0 && (
          <section className="bg-paper">
            <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
              <SectionHeading eyebrow="Families" title="What families tell us." center />
              <ul className="mt-14 grid gap-6 md:grid-cols-3">
                {site.testimonials.map((t) => (
                  <li key={t.name} className="flex flex-col rounded-3xl bg-mist p-8">
                    <p className="font-display text-5xl leading-none text-tide" aria-hidden="true">“</p>
                    <blockquote className="mt-2 flex-1 text-[1.05rem]">{t.quote}</blockquote>
                    <p className="mt-6 font-bold">{t.name}</p>
                    <p className="text-sm text-ink-soft">{t.relation}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* Admissions preview */}
        <section className="border-t border-line bg-mist">
          <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
            <SectionHeading eyebrow="Moving in" title="From first call to moving in, in four steps." />
            <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {admissionSteps.map(([title, text], i) => (
                <li key={title}>
                  <Reveal delay={i * 90} className="h-full rounded-3xl bg-paper p-7">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink font-display text-xl text-lime">{i + 1}</span>
                    <h3 className="mt-5 text-[1.4rem]">{title}</h3>
                    <p className="mt-2 text-ink-soft">{text}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
            <Link href="/admissions" className="mt-10 inline-flex items-center gap-2 font-bold text-tide hover:text-tide-deep">
              Admissions, costs and common questions <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>

        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
