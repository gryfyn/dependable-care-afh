import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  Activity,
  HeartHandshake,
  Home,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Users,
  Utensils,
} from "lucide-react";

const services = [
  {
    icon: HeartHandshake,
    title: "Personal Care",
    text: "Respectful help with bathing, dressing, grooming, mobility, meals, and daily routines.",
  },
  {
    icon: Stethoscope,
    title: "Health Oversight",
    text: "Medication reminders, wellness observation, care coordination, and family updates.",
  },
  {
    icon: Utensils,
    title: "Meals & Comfort",
    text: "Home-style meals, snacks, hydration support, laundry, housekeeping, and a clean setting.",
  },
  {
    icon: Activity,
    title: "Daily Engagement",
    text: "Conversation, activities, gentle movement, outdoor time, and meaningful companionship.",
  },
];

const photos = [
  ["/assets/community.jpeg", "Warm community"],
  ["/assets/dining.png", "Home-style meals"],
  ["/assets/sittingroom.jpeg", "Shared living space"],
  ["/assets/bedroom.png", "Comfortable bedroom"],
];

const steps = [
  ["1", "Start the conversation", "Tell us about your loved one's needs, routines, preferences, and care goals."],
  ["2", "Tour the home", "Walk through the spaces, meet the team, and ask detailed questions about daily life."],
  ["3", "Create a care plan", "We shape support around health needs, personal habits, family expectations, and comfort."],
  ["4", "Move in with support", "Our team helps make the transition calm, familiar, and well communicated."],
];

function Eyebrow({ children, light = false }) {
  return (
    <p
      className={`mb-5 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.16em] ${
        light ? "text-white/55" : "text-primary"
      }`}
    >
      <span className={`h-px w-8 ${light ? "bg-accent" : "bg-primary"}`} />
      {children}
    </p>
  );
}

function SectionTitle({ children, light = false }) {
  return (
    <h2
      className={`font-serif text-[clamp(2.2rem,5vw,4.4rem)] font-light leading-[1.02] ${
        light ? "text-white" : "text-secondary"
      }`}
    >
      {children}
    </h2>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main id="home">
        <section className="relative -mt-[76px] min-h-[calc(100vh+76px)] overflow-hidden md:-mt-[112px] md:min-h-[calc(100vh+112px)]">
          <Image
            src="/assets/patio.jpeg"
            alt="Comfortable outdoor patio at a residential care home"
            fill
            sizes="100vw"
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-secondary/72" />
          <div className="absolute inset-0 bg-[linear-gradient(110deg,rgba(12,76,107,0.92),rgba(12,76,107,0.62)_48%,rgba(45,160,154,0.34))]" />
          <div className="absolute left-0 right-0 top-0 z-10 flex h-[3px]">
            <span className="flex-1 bg-primary" />
            <span className="flex-1 bg-accent" />
          </div>

          <div className="relative z-10 mx-auto grid min-h-[calc(100vh+76px)] max-w-7xl grid-cols-1 content-center gap-10 px-6 pb-16 pt-40 md:min-h-[calc(100vh+112px)] md:px-10 md:pt-48 lg:grid-cols-12 lg:pb-20">
            <div className="lg:col-span-7">
              <Eyebrow light>Compassionate care since 2010</Eyebrow>
              <h1 className="max-w-4xl font-serif text-[clamp(3.2rem,8vw,6.7rem)] font-light leading-[0.98] text-white">
                Dependable care,
                <br />
                <em className="text-accent">peaceful living.</em>
              </h1>
              <p className="mt-7 max-w-xl text-base font-light leading-8 text-white/68 sm:text-lg">
                A residential care home designed around safety, dignity, and the familiar
                rhythms that help every resident feel known.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link
                  href="#contact"
                  className="bg-primary px-8 py-4 text-[12px] font-bold uppercase tracking-[0.12em] text-white transition hover:bg-primary/90"
                >
                  Schedule a Tour
                </Link>
                <Link
                  href="#services"
                  className="border border-white/30 bg-white/5 px-8 py-4 text-[12px] font-bold uppercase tracking-[0.12em] text-white backdrop-blur transition hover:bg-white/10"
                >
                  Explore Care
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-px self-end bg-white/12 lg:col-span-4 lg:col-start-9">
              {[
                ["24/7", "Support available"],
                ["1:1", "Personal attention"],
                ["Safe", "Residential setting"],
                ["Family", "Communication first"],
              ].map(([value, label]) => (
                <div key={label} className="bg-secondary/58 p-5 text-white backdrop-blur sm:p-7">
                  <span className="block font-serif text-4xl font-light text-accent sm:text-5xl">
                    {value}
                  </span>
                  <span className="mt-2 block text-[10px] font-semibold uppercase tracking-[0.12em] text-white/48">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="grid grid-cols-2 gap-px bg-border text-center lg:grid-cols-4">
          {[
            [ShieldCheck, "Licensed & insured"],
            [Users, "Family communication"],
            [Home, "Residential comfort"],
            [Sparkles, "Clean daily routines"],
          ].map(([Icon, label]) => (
            <div key={label} className="bg-white px-5 py-7">
              <Icon className="mx-auto mb-3 h-6 w-6 text-primary" />
              <p className="text-[11px] font-bold uppercase tracking-[0.13em] text-secondary/55">
                {label}
              </p>
            </div>
          ))}
        </section>

        <section className="grid grid-cols-1 gap-px bg-border lg:grid-cols-2">
          <div className="bg-white px-6 py-16 sm:px-10 lg:px-16 lg:py-24">
            <Eyebrow>Welcome home</Eyebrow>
            <SectionTitle>
              Care that feels personal,
              <br />
              because it is.
            </SectionTitle>
            <p className="mt-7 max-w-xl text-[15px] leading-8 text-secondary/58">
              Dependable Care combines professional oversight with the calm pace of a
              real home. Residents receive help with daily needs while keeping room for
              personal routines, privacy, conversation, and family connection.
            </p>
            <Link
              href="#admissions"
              className="mt-8 inline-flex border-b border-primary pb-1 text-[12px] font-bold uppercase tracking-[0.12em] text-primary"
            >
              Learn about admissions
            </Link>
          </div>
          <div className="relative min-h-[420px] overflow-hidden">
            <Image
              src="/assets/community.jpeg"
              alt="Caregiver spending time with residents"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover transition duration-700 hover:scale-105"
            />
          </div>
        </section>

        <section id="services" className="bg-muted px-6 py-16 sm:px-10 lg:px-16 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
              <div>
                <Eyebrow>Everyday support</Eyebrow>
                <SectionTitle>
                  Thoughtful care for
                  <br />
                  daily life.
                </SectionTitle>
              </div>
              <p className="self-end text-[15px] leading-8 text-secondary/55">
                Services are shaped around the resident, not a template. We focus on
                practical assistance, health awareness, comfort, and meaningful days.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-px bg-border md:grid-cols-2 lg:grid-cols-4">
              {services.map(({ icon: Icon, title, text }, index) => (
                <article key={title} className="group bg-white p-7 transition hover:bg-background lg:p-9">
                  <span className="mb-8 block font-serif text-4xl font-light text-primary/55">
                    0{index + 1}
                  </span>
                  <Icon className="mb-5 h-7 w-7 text-accent" />
                  <h3 className="font-serif text-2xl font-normal text-secondary">{title}</h3>
                  <p className="mt-4 text-sm leading-7 text-secondary/56">{text}</p>
                  <span className="mt-8 block h-0.5 w-10 bg-primary transition-all group-hover:w-full" />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="grid h-[240px] grid-cols-2 gap-px overflow-hidden bg-border md:h-[320px] lg:grid-cols-4">
          {photos.map(([src, label]) => (
            <figure key={label} className="group relative overflow-hidden">
              <Image
                src={src}
                alt={label}
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-secondary/80 to-transparent p-5 text-[10px] font-bold uppercase tracking-[0.12em] text-white opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100">
                {label}
              </figcaption>
            </figure>
          ))}
        </section>

        <section className="relative overflow-hidden bg-secondary px-6 py-20 text-white sm:px-10 lg:px-16 lg:py-28">
          <Image
            src="/assets/sittingroom.jpeg"
            alt="Comfortable shared living space"
            fill
            sizes="100vw"
            className="object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-secondary/78" />
          <div className="relative mx-auto max-w-4xl text-center">
            <div className="mx-auto mb-8 h-px w-12 bg-accent/60" />
            <blockquote className="font-serif text-[clamp(1.7rem,4vw,3.6rem)] font-light leading-tight">
              A calm home environment where dependable support and genuine
              relationship work together.
            </blockquote>
            <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.16em] text-white/42">
              Dependable Care Residential Center
            </p>
          </div>
        </section>

        <section id="admissions" className="grid grid-cols-1 gap-px bg-border lg:grid-cols-2">
          <div className="bg-muted px-6 py-16 sm:px-10 lg:px-16 lg:py-24">
            <Eyebrow>Admission process</Eyebrow>
            <SectionTitle>
              Getting started
              <br />
              is simple.
            </SectionTitle>
            <div className="mt-10">
              {steps.map(([number, title, text]) => (
                <div key={number} className="flex gap-5 border-b border-secondary/10 py-6 first:pt-0 last:border-b-0">
                  <span className="w-10 shrink-0 font-serif text-4xl font-light leading-none text-primary">
                    {number}.
                  </span>
                  <div>
                    <h3 className="font-semibold text-secondary">{title}</h3>
                    <p className="mt-2 text-sm leading-7 text-secondary/55">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div id="contact" className="bg-white px-6 py-16 sm:px-10 lg:px-16 lg:py-24">
            <Eyebrow>Reach us</Eyebrow>
            <SectionTitle>
              Start with a
              <br />
              conversation.
            </SectionTitle>
            <p className="mt-7 text-[15px] leading-8 text-secondary/55">
              Contact us to schedule a tour, discuss care needs, or ask whether
              Dependable Care is the right fit for your family.
            </p>

            <div className="mt-9 border border-border">
              {[
                ["Phone", "(123) 456-7890", "tel:1234567890"],
                ["Email", "info@dependablecare.com", "mailto:info@dependablecare.com"],
                ["Visit", "123 Care Lane, Comfort City, CA 90210", "#home"],
              ].map(([label, value, href]) => (
                <a
                  key={label}
                  href={href}
                  className="grid grid-cols-[92px_1fr] border-b border-border last:border-b-0 hover:bg-muted/50"
                >
                  <span className="border-r border-border px-4 py-4 text-[10px] font-bold uppercase tracking-[0.12em] text-secondary/34">
                    {label}
                  </span>
                  <span className="px-5 py-4 text-sm text-secondary/70">{value}</span>
                </a>
              ))}
            </div>

            <Link
              href="tel:1234567890"
              className="mt-8 inline-flex bg-primary px-8 py-4 text-[12px] font-bold uppercase tracking-[0.12em] text-white transition hover:bg-primary/90"
            >
              Call to Schedule
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
