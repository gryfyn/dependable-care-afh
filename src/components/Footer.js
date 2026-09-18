import Link from "next/link";
import { fullAddress, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="on-ink bg-ink text-paper/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl text-paper">{site.name}</p>
          <p className="mt-1">{site.kind}</p>
          {site.licenseNumber && <p className="mt-4 text-sm text-paper/60">{site.licenseNumber}</p>}
        </div>

        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.12em] text-lime">Reach us</p>
          <p>
            <a href={site.phoneHref} className="hover:text-paper">{site.phone}</a>
          </p>
          <p>
            <a href={`mailto:${site.email}`} className="hover:text-paper">{site.email}</a>
          </p>
          <p className="mt-2">{fullAddress}</p>
        </div>

        <nav aria-label="Footer">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.12em] text-lime">On this site</p>
          <ul className="space-y-1">
            <li><Link href="/#day" className="hover:text-paper">A day here</Link></li>
            <li><Link href="/#care" className="hover:text-paper">Care</Link></li>
            <li><Link href="/#house" className="hover:text-paper">The house</Link></li>
            <li><Link href="/admissions" className="hover:text-paper">Admissions</Link></li>
            <li><Link href="/#visit" className="hover:text-paper">Book a visit</Link></li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-paper/10">
        <p className="mx-auto max-w-6xl px-5 py-5 text-sm text-paper/50 sm:px-8">
          © {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </footer>
  );
}
