import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { nav, serviceGroups } from "@/lib/content";
import { fullAddress, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="on-ink bg-ink text-paper/75">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1fr_1.1fr] lg:py-20">
        <div>
          <Link href="/" className="flex items-center gap-3">
            <span className="relative h-12 w-12 overflow-hidden rounded-full bg-paper/5">
              <Image src="/assets/logo.png" alt="" fill sizes="48px" className="scale-125 object-cover" />
            </span>
            <span>
              <span className="block font-display text-2xl text-paper">{site.name}</span>
              <span className="block text-sm">{site.kind}</span>
            </span>
          </Link>
          <p className="mt-6 max-w-sm">
            A small, licensed home where a few residents live with round-the-clock care, home cooking and people who
            know them well.
          </p>
          {site.licenseNumber && <p className="mt-4 text-sm text-paper/55">{site.licenseNumber}</p>}
        </div>

        <nav aria-label="Footer pages">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.12em] text-lime">Pages</p>
          <ul className="space-y-2">
            {nav.map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="hover:text-paper">{label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Footer services">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.12em] text-lime">Care</p>
          <ul className="space-y-2">
            {serviceGroups.map((g) => (
              <li key={g.id}>
                <Link href={`/services#${g.id}`} className="hover:text-paper">{g.title}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.12em] text-lime">Reach us</p>
          <ul className="space-y-4">
            <li className="flex gap-3">
              <Phone className="mt-1 h-4 w-4 shrink-0 text-lime" aria-hidden="true" />
              <a href={site.phoneHref} className="text-lg font-bold text-paper hover:text-lime">{site.phone}</a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-1 h-4 w-4 shrink-0 text-lime" aria-hidden="true" />
              <a href={`mailto:${site.email}`} className="break-all hover:text-paper">{site.email}</a>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-lime" aria-hidden="true" />
              <span>{fullAddress}</span>
            </li>
          </ul>
          <Link
            href="/contact"
            className="mt-6 inline-flex rounded-full bg-lime px-6 py-3 font-bold text-ink hover:bg-paper"
          >
            Book a tour
          </Link>
        </div>
      </div>
      <div className="border-t border-paper/10">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-3 px-5 py-6 text-sm text-paper/50 sm:px-8">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>We welcome residents of every race, religion, gender and background.</p>
        </div>
      </div>
    </footer>
  );
}
