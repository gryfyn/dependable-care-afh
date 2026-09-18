import Image from "next/image";
import { Accessibility, BedDouble, Flame, ShieldCheck, Trees, Utensils } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DayInTheHouse from "@/components/DayInTheHouse";
import Gallery from "@/components/Gallery";
import Reveal from "@/components/Reveal";
import { CtaBand, PageHero, SectionHeading } from "@/components/Blocks";
import { galleryPhotos } from "@/lib/content";

export const metadata = {
  title: "Our home | Dependable Care",
  description: "Take a photo tour of Dependable Care: private bedrooms, shared living spaces, an accessible layout and a garden.",
};

const features = [
  [BedDouble, "Bedrooms", "Furnished rooms with a comfortable bed, storage and a window. Residents are welcome to bring their own furniture, photos and bedding."],
  [Accessibility, "Accessible throughout", "Wide doorways, grab bars, walk-in or roll-in showers and step-free routes for walkers and wheelchairs."],
  [Utensils, "Kitchen & dining", "A working family kitchen where every meal is cooked, and one dining table where everyone eats together."],
  [Trees, "Garden & patio", "A fenced back garden with seating in sun and shade, for fresh air, walks and summer meals."],
  [ShieldCheck, "Safety systems", "Smoke and carbon monoxide alarms, door alarms, and a call system so residents can reach a caregiver any time."],
  [Flame, "Emergency ready", "Written evacuation plans, regular fire drills and staff trained for emergencies."],
];

export default function OurHomePage() {
  return (
    <>
      <Header />
      <main id="main">
        <PageHero
          variant="centered"
          eyebrow="Our home"
          title="A real house, made for care."
          intro="Everything families expect from a home, with the safety features care needs quietly built in."
          image="/images/house-exterior.jpg"
          alt="Craftsman-style house with a front porch"
        />

        <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Photo tour" title="Have a look around." />
            <p className="max-w-sm text-ink-soft">Select any photo to see it larger. Better still, come and see it in person.</p>
          </div>
          <div className="mt-12">
            <Gallery photos={galleryPhotos} />
          </div>
        </section>

        <DayInTheHouse />

        <section className="bg-paper">
          <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
            <SectionHeading eyebrow="Inside & out" title="Thought through for the people who live here." />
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
              eyebrow="The neighborhood"
              title="A quiet street, close to everything that matters."
              intro="The house sits on a residential street, close to hospitals, doctors' offices, pharmacies, shops and places of worship, and easy for family to reach."
            />
          </Reveal>
        </section>

        <CtaBand title="Photos only tell you so much." text="Book a tour to see the rooms, meet the caregivers and get a feel for the house." />
      </main>
      <Footer />
    </>
  );
}
