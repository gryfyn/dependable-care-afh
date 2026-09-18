"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Clock, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { nav } from "@/lib/content";
import { fullAddress, site } from "@/lib/site";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the drawer on navigation and lock page scroll while it is open.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      {/* Info bar */}
      <div className="on-ink hidden bg-ink text-[0.85rem] text-paper/75 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-2 sm:px-8">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-lime" aria-hidden="true" />
              {fullAddress}
            </span>
            <span className="hidden items-center gap-2 lg:flex">
              <Clock className="h-3.5 w-3.5 text-lime" aria-hidden="true" />
              {site.officeHours}
            </span>
          </div>
          <div className="flex items-center gap-6">
            {site.licenseNumber && <span>{site.licenseNumber}</span>}
            <a href={`mailto:${site.email}`} className="flex items-center gap-2 hover:text-paper">
              <Mail className="h-3.5 w-3.5 text-lime" aria-hidden="true" />
              {site.email}
            </a>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/assets/logo-mark.svg" alt="" width={44} height={44} priority unoptimized className="h-11 w-11" />
            <span className="leading-tight">
              <span className="block whitespace-nowrap font-display text-[1.1rem] sm:text-[1.3rem]">{site.name}</span>
              <span className="block text-[0.8rem] text-ink-soft">{site.kind}</span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 xl:flex">
            {nav.map(([href, label]) => (
              <Link
                key={href}
                href={href}
                aria-current={isActive(href) ? "page" : undefined}
                className={`relative whitespace-nowrap rounded-full px-3.5 py-2 text-[0.95rem] transition-colors ${
                  isActive(href) ? "bg-mist font-bold text-ink" : "text-ink-soft hover:text-ink"
                }`}
              >
                {label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={site.phoneHref}
              className="hidden items-center gap-2 whitespace-nowrap rounded-full border-2 border-line px-4 py-2 font-bold text-ink hover:border-tide sm:inline-flex xl:hidden 2xl:inline-flex"
            >
              <Phone className="h-4 w-4 text-tide" aria-hidden="true" />
              {site.phone}
            </a>
            <Link
              href="/admissions"
              className="hidden whitespace-nowrap rounded-full bg-tide px-5 py-2.5 font-bold text-paper hover:bg-tide-deep md:inline-flex"
            >
              Make a referral
            </Link>
            <a href={site.phoneHref} className="rounded-full bg-tide p-3 text-paper sm:hidden" aria-label={`Call ${site.phone}`}>
              <Phone className="h-5 w-5" />
            </a>
            <button
              type="button"
              className="rounded-full p-2.5 text-ink xl:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        <div id="mobile-nav" hidden={!open} className="h-[calc(100dvh-76px)] overflow-y-auto border-t border-line bg-paper xl:hidden">
          <nav aria-label="Main" className="mx-auto max-w-7xl px-5 py-4 sm:px-8">
            <ul>
              {nav.map(([href, label]) => (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={isActive(href) ? "page" : undefined}
                    className={`flex items-center justify-between border-b border-line py-4 font-display text-2xl ${
                      isActive(href) ? "text-tide" : ""
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 grid gap-3">
              <a href={site.phoneHref} className="flex items-center justify-center gap-2 rounded-full bg-tide px-6 py-4 font-bold text-paper">
                <Phone className="h-5 w-5" aria-hidden="true" /> Call {site.phone}
              </a>
              <Link href="/admissions" className="rounded-full border-2 border-line px-6 py-4 text-center font-bold">
                Make a referral
              </Link>
            </div>
            <p className="mt-8 text-sm text-ink-soft">{fullAddress}</p>
          </nav>
        </div>
      </header>
    </>
  );
}
