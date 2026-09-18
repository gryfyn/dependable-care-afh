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

function Breadcrumb({ current, light = false }) {
  return (
    <nav aria-label="Breadcrumb" className={`text-sm ${light ? "text-paper/60" : "text-ink-soft"}`}>
      <Link href="/" className={light ? "hover:text-paper" : "hover:text-ink"}>Home</Link>
      <span aria-hidden="true" className="mx-2">/</span>
      <span aria-current="page" className={`font-bold ${light ? "text-paper" : "text-ink"}`}>{current}</span>
    </nav>
  );
}

// Opening section for inner pages. Each page uses a different variant so
// the pages read as distinct places, not one repeated template:
//   dark     full-bleed photo under a dark wash
//   split    text left, framed photo right, on the light ground
//   centered headline centred over a wide panoramic photo
//   panel    text left, a content panel (children) right, no photo
export function PageHero({ variant = "dark", eyebrow, title, intro, image, alt, children }) {
  const heading = (light) => (
    <>
      <Breadcrumb current={eyebrow} light={light} />
      <h1 className="mt-6 text-[clamp(2.7rem,6.5vw,4.8rem)] leading-[1.02]">{title}</h1>
      {intro && <p className={`mt-6 text-[1.15rem] ${light ? "text-paper/80" : "text-ink-soft"}`}>{intro}</p>}
    </>
  );

  if (variant === "split") {
    return (
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-12 sm:px-8 lg:grid-cols-[1fr_1fr] lg:pb-28 lg:pt-16">
        <div className="rise">{heading(false)}</div>
        <div className="rise relative aspect-[5/4] overflow-hidden rounded-[2.5rem] rounded-tl-[8rem] [animation-delay:120ms]">
          <Image src={image} alt={alt} fill priority sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" />
        </div>
      </section>
    );
  }

  if (variant === "centered") {
    return (
      <section className="bg-paper">
        <div className="rise mx-auto max-w-3xl px-5 pb-12 pt-14 text-center sm:px-8 lg:pt-20 [&_nav]:justify-center [&_nav]:flex">
          {heading(false)}
        </div>
        <div className="mx-auto max-w-7xl px-5 pb-6 sm:px-8">
          <div className="rise relative aspect-[16/9] overflow-hidden rounded-[2rem] md:aspect-[21/8] [animation-delay:120ms]">
            <Image src={image} alt={alt} fill priority sizes="100vw" className="object-cover" />
          </div>
        </div>
      </section>
    );
  }

  if (variant === "panel") {
    return (
      <section className="border-b border-line bg-paper">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-12 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:pb-20 lg:pt-16">
          <div className="rise">{heading(false)}</div>
          <div className="rise [animation-delay:120ms]">{children}</div>
        </div>
      </section>
    );
  }

  return (
    <section className="on-ink relative overflow-hidden bg-ink text-paper">
      <Image src={image} alt={alt} fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-[linear-gradient(95deg,rgba(15,51,64,0.92)_0%,rgba(15,51,64,0.7)_42%,rgba(15,51,64,0.12)_100%)]" />
      <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <div className="rise max-w-2xl">{heading(true)}</div>
      </div>
    </section>
  );
}

export function CtaBand({ title = "Know someone who could be a good fit?", text = "Call us to talk through a referral or ask about current openings." }) {
  return (
    <section className="on-ink relative overflow-hidden bg-ink text-paper">
      <Image src="/images/laughing-together.jpg" alt="" fill sizes="100vw" className="object-cover opacity-30" />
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
          <Link href="/admissions" className="inline-flex items-center rounded-full border-2 border-paper/30 px-7 py-4 font-bold hover:border-paper">
            Make a referral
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
