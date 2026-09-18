import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DayInTheHouse from "@/components/DayInTheHouse";
import VisitForm from "@/components/VisitForm";
import { fullAddress, site } from "@/lib/site";

const differences = [
  ["A handful of residents", "Not a wing or a floor. Everyone lives under one roof and eats at one table."],
  ["The same faces every shift", "Residents aren't passed between rotating staff. Caregivers know each person's routines, moods and preferences."],
  ["A real neighborhood house", "Bedrooms, a sitting room, a kitchen that smells of dinner, a garden out back."],
];

const care = [
  {
    heading: "Everyday living",
    items: ["Bathing, dressing and grooming", "Help getting around, transfers and walkers", "Toileting and continence care", "Laundry and a clean, tidy room"],
  },
  {
    heading: "Health",
    items: ["Medications given and recorded on time", "Watching for changes and telling you about them", "Working with doctors, nurses and pharmacies", "Rides and paperwork for appointments"],
  },
  {
    heading: "Food and company",
    items: ["Three cooked meals a day, plus snacks", "Special diets and texture-modified food", "Garden time, music, games and conversation", "Birthdays and holidays, celebrated properly"],
  },
];

const rooms = [
  { src: "/assets/sittingroom.jpeg", alt: "Sitting room with sofas and armchairs", caption: "The sitting room", tall: true },
  { src: "/assets/dining.png", alt: "Dining table set for a meal", caption: "The dining table, where every meal is eaten", tall: true },
  { src: "/assets/bedroom.png", alt: "A resident's bedroom with a made bed", caption: "A resident's bedroom", tall: true },
];

const steps = [
  ["Call us", "Tell us about the person who needs care. We'll be honest if we're not the right fit."],
  ["Visit the house", "See the rooms, meet the caregivers, stay for a cup of coffee."],
  ["Plan the care together", "We write down routines, health needs and preferences with you before anything is decided."],
  ["Move in", "We help with the move and call you in the first days to tell you how it's going."],
];

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main">
        {/* Hero: the claim, and the house that proves it */}
        <section className="mx-auto grid max-w-6xl gap-10 px-5 pb-16 pt-12 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-14 lg:pb-24 lg:pt-16">
          <div className="rise">
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-tide">
              {site.kind}
              {site.founded && ` · Since ${site.founded}`}
            </p>
            <h1 className="mt-5 text-[clamp(2.9rem,7.5vw,5.4rem)] leading-[0.98]">
              A house,
              <br />
              not a facility.
            </h1>
            <p className="mt-7 max-w-xl text-[1.15rem] text-ink-soft">
              At {site.name}, a few residents share a real home. Caregivers are there day and night, and they know
              each person by name, by habit and by how they take their coffee.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href={site.phoneHref}
                className="inline-flex items-center gap-2 rounded-full bg-tide px-7 py-4 font-bold text-paper hover:bg-tide-deep"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                Call {site.phone}
              </a>
              <Link
                href="#visit"
                className="inline-flex items-center rounded-full border-2 border-ink/15 px-7 py-4 font-bold hover:border-ink/40"
              >
                Book a visit
              </Link>
            </div>
          </div>

          <figure className="rise [animation-delay:120ms]">
            <div className="relative aspect-[3/2] overflow-hidden rounded-[2rem]">
              <Image
                src="/assets/patio.jpeg"
                alt="The back patio with a table and chairs, a lawn and trees in blossom behind"
                fill
                priority
                sizes="(min-width: 1024px) 520px, 100vw"
                className="object-cover object-bottom"
              />
            </div>
            <figcaption className="mt-3 text-sm text-ink-soft">The back patio and garden, in spring.</figcaption>
          </figure>
        </section>

        {/* What an adult family home is */}
        <section className="border-y border-line bg-paper">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
            <h2 className="max-w-2xl text-[clamp(1.8rem,3.6vw,2.6rem)] leading-tight">
              An adult family home is care in a home, not a building full of hallways.
            </h2>
            <dl className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
              {differences.map(([term, detail]) => (
                <div key={term} className="border-t-2 border-tide pt-5">
                  <dt className="text-lg font-bold">{term}</dt>
                  <dd className="mt-2 text-ink-soft">{detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <DayInTheHouse />

        {/* Care */}
        <section id="care" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-tide">Care</p>
              <h2 className="mt-4 text-[clamp(2.2rem,5vw,3.4rem)] leading-[1.05]">What we help with.</h2>
              <p className="mt-6 text-ink-soft">
                Every resident gets a written care plan, made with them and their family, and updated when their
                needs change. Ask us about anything not on this list.
              </p>
            </div>
            <div className="grid gap-10 sm:grid-cols-3 sm:gap-8">
              {care.map(({ heading, items }) => (
                <div key={heading}>
                  <h3 className="border-b border-line pb-3 text-[1.35rem]">{heading}</h3>
                  <ul className="mt-4 space-y-3">
                    {items.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-tide" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* The house */}
        <section id="house" className="bg-paper">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.14em] text-tide">The house</p>
                <h2 className="mt-4 text-[clamp(2.2rem,5vw,3.4rem)] leading-[1.05]">Have a look around.</h2>
              </div>
              <p className="max-w-sm text-ink-soft">Better still, come and see it. Visits are welcome.</p>
            </div>

            <figure className="mt-12">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] md:aspect-[16/8]">
                <Image
                  src="/assets/community.jpeg"
                  alt="Caregivers and residents in matching holiday shirts around the dining table"
                  fill
                  sizes="(min-width: 1152px) 1088px, 100vw"
                  className="object-cover object-[50%_45%]"
                />
              </div>
              <figcaption className="mt-3 text-sm text-ink-soft">
                December at the dining table: caregivers and residents in matching holiday shirts.
              </figcaption>
            </figure>

            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              {rooms.map((room) => (
                <figure key={room.src}>
                  <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                    <Image src={room.src} alt={room.alt} fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover" />
                  </div>
                  <figcaption className="mt-3 text-sm text-ink-soft">{room.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Admissions summary — a real sequence, so it is numbered */}
        <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-tide">Moving in</p>
          <h2 className="mt-4 max-w-2xl text-[clamp(2.2rem,5vw,3.4rem)] leading-[1.05]">
            From first call to moving in, in four steps.
          </h2>
          <ol className="mt-12 grid gap-8 md:grid-cols-4">
            {steps.map(([title, text], i) => (
              <li key={title}>
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink font-display text-lg text-lime">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-[1.3rem]">{title}</h3>
                <p className="mt-2 text-ink-soft">{text}</p>
              </li>
            ))}
          </ol>
          <Link href="/admissions" className="mt-10 inline-block font-bold text-tide underline underline-offset-4 hover:text-tide-deep">
            Admissions, costs and common questions
          </Link>
        </section>

        {/* Visit */}
        <section id="visit" className="border-t border-line bg-mist">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:py-28">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-tide">Visit</p>
              <h2 className="mt-4 text-[clamp(2.2rem,5vw,3.4rem)] leading-[1.05]">Come and see the house.</h2>
              <p className="mt-6 text-ink-soft">
                The quickest way is to call. If it&apos;s late, or you&apos;d rather write, leave your details and
                we&apos;ll call you back.
              </p>
              <dl className="mt-8 space-y-5">
                <div>
                  <dt className="text-sm font-bold uppercase tracking-[0.12em] text-ink-soft">Phone</dt>
                  <dd className="mt-1 font-display text-3xl">
                    <a href={site.phoneHref} className="hover:text-tide">{site.phone}</a>
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-bold uppercase tracking-[0.12em] text-ink-soft">Address</dt>
                  <dd className="mt-1">{fullAddress}</dd>
                </div>
                <div>
                  <dt className="text-sm font-bold uppercase tracking-[0.12em] text-ink-soft">Visiting</dt>
                  <dd className="mt-1">{site.visitingHours}</dd>
                </div>
              </dl>
            </div>
            <VisitForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
