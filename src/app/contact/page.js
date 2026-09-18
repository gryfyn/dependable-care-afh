import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import { PageHero, SectionHeading } from "@/components/Blocks";
import { fullAddress, mapsQuery, site } from "@/lib/site";

export const metadata = {
  title: "Contact & tours | Dependable Care",
  description: "Call, email or send a message to book a tour of Dependable Care adult family home.",
};

export default function ContactPage() {
  const cards = [
    [Phone, "Call", site.phone, site.phoneHref, "Fastest way to reach us"],
    [Mail, "Email", site.email, `mailto:${site.email}`, "We reply the same or next day"],
    [MapPin, "Visit", fullAddress, `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`, "Tours by appointment"],
    [Clock, "Hours", site.officeHours, null, site.visitingHours],
  ];

  return (
    <>
      <Header />
      <main id="main">
        <PageHero
          eyebrow="Contact & tours"
          title="Let's talk."
          intro="Whether you're planning ahead or need care this week, we're glad to help. Call, email, or send a message and we'll get back to you."
          image="/images/resident-portrait-2.jpg"
          alt="A smiling older woman"
        />

        <section className="relative z-10 mx-auto -mt-12 max-w-7xl px-5 sm:px-8">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map(([Icon, label, value, href, note]) => {
              const inner = (
                <>
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-lime">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <p className="mt-5 text-sm font-bold uppercase tracking-[0.12em] text-ink-soft">{label}</p>
                  <p className="mt-1 break-words text-[1.1rem] font-bold">{value}</p>
                  <p className="mt-1 text-sm text-ink-soft">{note}</p>
                </>
              );
              return (
                <li key={label} className="rounded-3xl bg-paper p-6 shadow-[0_25px_50px_-30px_rgba(15,51,64,0.35)]">
                  {href ? (
                    <a href={href} className="block hover:text-tide" {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>
                      {inner}
                    </a>
                  ) : (
                    inner
                  )}
                </li>
              );
            })}
          </ul>
        </section>

        <section className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:py-28">
          <div>
            <SectionHeading
              eyebrow="Send a message"
              title="Book a tour or ask a question."
              intro="Tell us a little about who the care is for. There's no obligation, and we'll never pass your details on."
            />
            <div className="mt-10 rounded-3xl bg-ink p-8 text-paper on-ink">
              <p className="font-display text-2xl">Need care urgently?</p>
              <p className="mt-2 text-paper/70">If someone is being discharged from hospital soon, please call rather than write so we can move quickly.</p>
              <a href={site.phoneHref} className="mt-5 inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3 font-bold text-ink hover:bg-paper">
                <Phone className="h-5 w-5" aria-hidden="true" /> {site.phone}
              </a>
            </div>
          </div>
          <ContactForm />
        </section>

        <section aria-label="Map" className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
          <div className="overflow-hidden rounded-3xl border border-line bg-paper">
            <iframe
              title={`Map showing ${fullAddress}`}
              src={`https://www.google.com/maps?q=${mapsQuery}&output=embed`}
              className="h-[420px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
