import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { Check, CtaBand, Eyebrow, SectionHeading } from "@/components/Blocks";
import { site } from "@/lib/site";

export const metadata = pageMetadata({ absolute: "Dependable Care | Adult Mental Health Treatment in Oregon" }, "Dependable Care provides adult mental health residential treatment in Oregon, with 24-hour support, daily life skills and a transition to independent living.", "/");

const promises = [
  ["Awake staff 24/7", "Trained staff on site and awake around the clock, every day of the year."],
  ["An individual treatment plan", "Built with each resident and their team, and reviewed as they progress."],
  ["Medication management", "Medications given as prescribed and coordinated with each resident's prescriber."],
  ["A plan for what comes next", "Skills and support aimed at the most independent setting that fits."],
];

const explore = [
  { href: "/services", title: "Treatment & services", text: "24-hour support, medication management, mental health support, life skills and transition planning.", image: "/images/group-session.jpg", span: "lg:col-span-3" },
  { href: "/our-facility", title: "Our facility", text: "A photo tour of the building and what a typical day looks like.", image: "/images/living-room.jpg", span: "lg:col-span-3" },
  { href: "/about", title: "About us", text: "Our approach, our values, and who we serve.", image: "/images/peer-support.jpg", span: "lg:col-span-2" },
  { href: "/referrals", title: "Referrals", text: "How to refer, what to send, funding, and common questions.", image: "/images/journaling.jpg", span: "lg:col-span-2" },
  { href: "/contact", title: "Contact us", text: "Call, email or send a message to ask about openings.", image: "/images/resident-woman.jpg", span: "md:col-span-2 lg:col-span-2" },
];

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main">
        {/* Hero */}
        <section className="on-ink relative overflow-hidden bg-ink text-paper">
          <Image
            src="/images/hero-talk.jpg"
            alt="A staff member and a resident talking together at a table"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[65%_center]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(95deg,rgba(15,51,64,0.96)_0%,rgba(15,51,64,0.86)_38%,rgba(15,51,64,0.3)_75%,rgba(15,51,64,0.15)_100%)]" />
          <div className="relative mx-auto grid min-h-[min(88vh,820px)] max-w-7xl content-center px-5 py-24 sm:px-8">
            <div className="rise max-w-2xl">
              <Eyebrow light>{site.kind}</Eyebrow>
              <h1 className="mt-6 text-[clamp(3rem,7.5vw,5.8rem)] leading-[0.98]">
                Stability first.
                <br />
                <span className="text-lime">Then the next step.</span>
              </h1>
              <p className="mt-7 max-w-xl text-[1.2rem] text-paper/85">
                {site.name} is a 24-hour residential treatment facility for adults living with mental illness. We
                provide structure, support and skills in a home-like setting, so residents can get well and move
                toward living more independently.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link href="/referrals" className="inline-flex items-center gap-2 rounded-full bg-lime px-8 py-4 font-bold text-ink hover:bg-paper">
                  Make a referral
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

        {/* What a residential treatment facility is */}
        <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:py-32">
          <Reveal className="relative">
            <div className="relative aspect-[4/5] w-[82%] overflow-hidden rounded-[2rem]">
              <Image src="/images/group-session.jpg" alt="A small group meeting in a bright room" fill sizes="(min-width: 1024px) 480px, 80vw" className="object-cover" />
            </div>
            <div className="absolute bottom-[-8%] right-0 aspect-square w-[48%] overflow-hidden rounded-[1.5rem] border-8 border-mist">
              <Image src="/images/life-skills-cooking.jpg" alt="A resident cooking in a kitchen" fill sizes="(min-width: 1024px) 300px, 45vw" className="object-cover" />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <SectionHeading
              eyebrow="What we are"
              title="Between the hospital and home."
              intro="A residential treatment facility is a licensed, 24-hour setting for adults who need more support than they can get living on their own, but don't need a hospital."
            />
            <ul className="mt-8 space-y-4 text-[1.05rem]">
              <Check>A safe, structured place to stabilize after a hospital stay or crisis.</Check>
              <Check>Daily support with medications, routines and mental health goals.</Check>
              <Check>Practical skills for cooking, budgeting, appointments and daily life.</Check>
              <Check>A clear plan toward supported housing or living independently.</Check>
            </ul>
            <Link href="/about" className="mt-9 inline-flex items-center gap-2 font-bold text-tide hover:text-tide-deep">
              About our approach <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </section>

        {/* Explore: one card per page, so each page has its own job */}
        <section className="bg-paper">
          <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
            <SectionHeading eyebrow="Find your way" title="For referral partners, families and residents." />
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
          <section className="bg-mist">
            <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
              <SectionHeading eyebrow="In their words" title="What people tell us." center />
              <ul className="mt-14 grid gap-6 md:grid-cols-3">
                {site.testimonials.map((t) => (
                  <li key={t.name} className="flex flex-col rounded-3xl bg-paper p-8">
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
