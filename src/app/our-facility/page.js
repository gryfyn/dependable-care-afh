import { breadcrumb, pageMetadata } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import Image from "next/image";
import { Accessibility, BedDouble, Flame, ShieldCheck, Trees, Utensils } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DayInTheHouse from "@/components/DayInTheHouse";
import Gallery from "@/components/Gallery";
import Reveal from "@/components/Reveal";
import { CtaBand, PageHero, SectionHeading } from "@/components/Blocks";
import { galleryPhotos } from "@/lib/content";

export const metadata = pageMetadata("Tour Our Residential Treatment Facility", "Explore daily life at our adult mental health residential treatment facility in Oregon, including shared spaces, resident rooms, safety features and routines.", "/our-facility");

const features = [
  [BedDouble, "Resident rooms", "Furnished bedrooms with a bed, storage and a window. Residents are encouraged to make their space their own."],
  [Utensils, "Teaching kitchen", "A full kitchen where residents plan, shop for and cook meals as part of building life skills."],
  [Trees, "Outdoor space", "A yard and patio for fresh air, gardening projects and quiet time."],
  [Accessibility, "Shared spaces", "A living room, dining room and quiet room for groups, meals, visits and time to unwind."],
  [ShieldCheck, "Safety and security", "Secure medication storage, smoke and carbon monoxide alarms, and staff awake on site 24 hours a day."],
  [Flame, "Emergency ready", "Written emergency and evacuation plans, regular drills and staff trained in crisis response."],
];

export default function OurFacilityPage() {
  return (
    <>
      <JsonLd data={breadcrumb("/our-facility")} />
      <Header />
      <main id="main">
        <PageHero
          variant="centered"
          eyebrow="Our facility"
          title="A calm, home-like place to get well."
          intro="Comfortable rooms, shared spaces and a real kitchen, with the safety and 24-hour staffing that treatment needs."
          image="/images/house-exterior.jpg"
          alt="The Dependable Care building from the street"
        />

        <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Photo tour" title="Have a look around." />
            <p className="max-w-sm text-ink-soft">Select any photo to see it larger. Tours are available for referral partners, families and prospective residents.</p>
          </div>
          <div className="mt-12">
            <Gallery photos={galleryPhotos} />
          </div>
        </section>

        <DayInTheHouse />

        <section className="bg-paper">
          <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
            <SectionHeading eyebrow="Inside & out" title="Designed for recovery." />
            <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {features.map(([Icon, title, text], i) => (
                <li key={title}>
                  <Reveal delay={(i % 3) * 90} className="h-full rounded-3xl bg-mist p-8">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ink text-lime">
                      <Icon className="h-7 w-7" aria-hidden="true" />
                    </span>
                    <h3 className="mt-6 text-[1.5rem]">{title}</h3>
                    <p className="mt-2 text-ink-soft">{text}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:py-32">
          <Reveal className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
            <Image src="/images/house-exterior-2.jpg" alt="A two-story house with a front garden" fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
          </Reveal>
          <Reveal delay={120}>
            <SectionHeading
              eyebrow="Location"
              title="Close to treatment, transit and community."
              intro="We're on a residential street, close to clinics, pharmacies, public transit, shops and parks, so residents can get to appointments and practice getting around on their own."
            />
          </Reveal>
        </section>

        <CtaBand title="See it for yourself." text="Arrange a tour for yourself, a client or a family member." />
      </main>
      <Footer />
    </>
  );
}
