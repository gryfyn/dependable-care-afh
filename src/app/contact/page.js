import JsonLd from "@/components/JsonLd";
import { pageMetadata, breadcrumb } from "@/lib/seo";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import { PageHero, SectionHeading } from "@/components/Blocks";
import { crisisLine, fullAddress, mapsQuery, site } from "@/lib/site";

export const metadata = pageMetadata("Contact Us About Residential Treatment", "Contact Dependable Care about adult mental health residential treatment in Oregon. Ask about current openings, case manager referrals or scheduling a tour.", "/contact");

export default function ContactPage() {
  const cards = [
    [Phone, "Call", site.phone, site.phoneHref, "Fastest way to reach us"],
    [Mail, "Email", site.email, `mailto:${site.email}`, "We reply the same or next day"],
    [MapPin, "Visit", fullAddress, `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`, "Tours by appointment"],
    [Clock, "Hours", site.officeHours, null, site.visitingHours],
  ];

  return (
    <>
      <JsonLd data={breadcrumb("/contact")} />
      <Header />
      <main id="main">
        <PageHero
          variant="panel"
          eyebrow="Contact"
          title="Let's talk."
          intro="Referral partners, families and prospective residents are all welcome to get in touch. Call, email or send a message and we'll get back to you."
        >
          <ul className="grid gap-3">
            {cards.map(([Icon, label, value, href, note]) => {
              const inner = (
                <span className="flex items-center gap-5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-ink text-lime">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-bold uppercase tracking-[0.12em] text-ink-soft">{label}</span>
                    <span className="block text-[1.1rem] font-bold">{value}</span>
                    <span className="block text-sm text-ink-soft">{note}</span>
                  </span>
                </span>
              );
              return (
                <li key={label} className="rounded-2xl bg-mist px-5 py-4">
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
        </PageHero>

        <section className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:py-28">
          <div>
            <SectionHeading
              eyebrow="Send a message"
              title="Ask about a referral, an opening or a tour."
              intro="Tell us who you are and how we can help. Please keep health details out of the form; we'll collect them securely."
            />
            <div className="mt-10 rounded-3xl bg-ink p-8 text-paper on-ink">
              <p className="font-display text-2xl">In a crisis?</p>
              <p className="mt-2 text-paper/75">
                This form isn&apos;t monitored around the clock. If you or someone else is in crisis, call or text{" "}
                <strong className="text-paper">988</strong> ({crisisLine.label}). If there is immediate danger, call{" "}
                <strong className="text-paper">911</strong>.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a href={crisisLine.call} className="inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3 font-bold text-ink hover:bg-paper">
                  <Phone className="h-5 w-5" aria-hidden="true" /> Call 988
                </a>
                <a href={crisisLine.text} className="inline-flex items-center rounded-full border-2 border-paper/30 px-6 py-3 font-bold hover:border-paper">
                  Text 988
                </a>
              </div>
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
