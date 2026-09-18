import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { Check, CtaBand, Eyebrow, SectionHeading } from "@/components/Blocks";
import { site } from "@/lib/site";

const promises = [
  ["Awake caregivers, day and night", "Someone is always up and in the house, including overnight."],
  ["A written care plan for everyone", "Made with the resident and family, and updated as needs change."],
  ["Home-cooked meals", "Three meals a day from our own kitchen, eaten together at one table."],
  ["Family always welcome", "Visit, call, or join us for a birthday. You'll always know how they're doing."],
];

const explore = [
  { href: "/services", title: "Care & services", text: "Personal care, medication, memory care, meals, activities and hospice support.", image: "/images/care-activity.jpg", span: "lg:col-span-3" },
  { href: "/our-home", title: "Our home", text: "A photo tour of the rooms and garden, and what a day in the house looks like.", image: "/images/living-room.jpg", span: "lg:col-span-3" },
  { href: "/about", title: "About us", text: "Who we are, what we believe, and how we compare with larger care settings.", image: "/images/couple.jpg", span: "lg:col-span-2" },
  { href: "/admissions", title: "Admissions", text: "The steps to moving in, ways to pay, and answers to common questions.", image: "/images/family-visit.jpg", span: "lg:col-span-2" },
  { href: "/contact", title: "Book a tour", text: "Call, email or send a message. We'll show you around.", image: "/images/resident-portrait-2.jpg", span: "md:col-span-2 lg:col-span-2" },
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

        {/* Explore: one card per page, so each page has its own job */}
        <section className="bg-paper">
          <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
            <SectionHeading eyebrow="Find your way" title="Everything you need to decide, one page at a time." />
            <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
              {explore.map(({ href, title, text, image, span }, i) => (
                <li key={href} className={span}>
                  <Reveal delay={(i % 3) * 90} className="h-full">
                    <Link href={href} className="group relative flex h-full min-h-[340px] flex-col justify-end overflow-hidden rounded-3xl bg-ink text-paper">
                      <Image src={image} alt="" fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover opacity-80 transition-transform duration-700 group-hover:scale-105" />
                      <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
                      <span className="relative p-7 sm:p-8">
                        <span className="block font-display text-[1.9rem] leading-tight">{title}</span>
                        <span className="mt-2 block max-w-md text-paper/80">{text}</span>
                        <span className="mt-5 inline-flex items-center gap-2 font-bold text-lime">
                          Go to page <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                        </span>
                      </span>
                    </Link>
                  </Reveal>
                </li>
              ))}
            </ul>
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

        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
