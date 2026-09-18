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
            <Image src="/assets/logo-mark.svg" alt="" width={48} height={48} unoptimized className="h-12 w-12" />
            <span>
              <span className="block font-display text-2xl text-paper">{site.name}</span>
              <span className="block text-sm">{site.kind}</span>
            </span>
          </Link>
          <p className="mt-6 max-w-sm">
            A licensed residential treatment facility giving adults living with mental illness 24-hour support,
            structure and a path toward independent living.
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
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.12em] text-lime">Services</p>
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
            href="/admissions"
            className="mt-6 inline-flex rounded-full bg-lime px-6 py-3 font-bold text-ink hover:bg-paper"
          >
            Make a referral
          </Link>
        </div>
      </div>
      <div className="border-t border-paper/10">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-3 px-5 py-6 text-sm text-paper/50 sm:px-8">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>
            In crisis? Call or text <a href="tel:988" className="font-bold text-paper/80 hover:text-paper">988</a>. In an emergency, call 911.
          </p>
        </div>
      </div>
    </footer>
  );
}
