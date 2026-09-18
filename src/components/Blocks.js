import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import { site } from "@/lib/site";

// Small shared building blocks used across pages.

export function Eyebrow({ children, light = false }) {
  return (
    <p className={`text-sm font-bold uppercase tracking-[0.14em] ${light ? "text-lime" : "text-tide"}`}>{children}</p>
  );
}

export function SectionHeading({ eyebrow, title, intro, light = false, center = false }) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
      <h2 className="mt-4 text-[clamp(2.1rem,4.6vw,3.4rem)] leading-[1.06]">{title}</h2>
      {intro && <p className={`mt-5 text-[1.1rem] ${light ? "text-paper/70" : "text-ink-soft"}`}>{intro}</p>}
    </div>
  );
}

// Photo banner that opens every inner page.
export function PageHero({ eyebrow, title, intro, image, alt }) {
  return (
    <section className="on-ink relative overflow-hidden bg-ink text-paper">
      <Image src={image} alt={alt} fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-[linear-gradient(95deg,rgba(15,51,64,0.92)_0%,rgba(15,51,64,0.7)_42%,rgba(15,51,64,0.12)_100%)]" />
      <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <div className="rise max-w-2xl">
          <Eyebrow light>{eyebrow}</Eyebrow>
          <h1 className="mt-5 text-[clamp(2.7rem,6.5vw,4.8rem)] leading-[1.02]">{title}</h1>
          {intro && <p className="mt-6 text-[1.15rem] text-paper/80">{intro}</p>}
        </div>
      </div>
    </section>
  );
}

export function CtaBand({ title = "Come and see the house.", text = "The best way to know if it's right is to visit. Call us, or book a time online." }) {
  return (
    <section className="on-ink relative overflow-hidden bg-ink text-paper">
      <Image src="/images/family-visit.jpg" alt="" fill sizes="100vw" className="object-cover opacity-30" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(15,51,64,0.97)_30%,rgba(15,51,64,0.7))]" />
      <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 py-20 sm:px-8 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <h2 className="text-[clamp(2rem,4.4vw,3.2rem)] leading-[1.05]">{title}</h2>
          <p className="mt-4 text-[1.1rem] text-paper/75">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={site.phoneHref} className="inline-flex items-center gap-2 rounded-full bg-lime px-7 py-4 font-bold text-ink hover:bg-paper">
            <Phone className="h-5 w-5" aria-hidden="true" />
            Call {site.phone}
          </a>
          <Link href="/contact" className="inline-flex items-center rounded-full border-2 border-paper/30 px-7 py-4 font-bold hover:border-paper">
            Book a tour
          </Link>
        </div>
      </div>
    </section>
  );
}

export function Check({ children }) {
  return (
    <li className="flex gap-3">
      <span aria-hidden="true" className="mt-[0.35em] flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-tide/12 text-tide">
        <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M2.5 6.5l2.2 2.2L9.5 3.5" />
        </svg>
      </span>
      <span>{children}</span>
    </li>
  );
}
