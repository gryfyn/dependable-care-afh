"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { site } from "@/lib/site";

const links = [
  ["/#day", "A day here"],
  ["/#care", "Care"],
  ["/#house", "The house"],
  ["/admissions", "Admissions"],
  ["/#visit", "Visit"],
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur">
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="relative h-10 w-10 overflow-hidden rounded-full bg-ink">
            <Image src="/assets/logo.png" alt="" fill sizes="40px" className="scale-125 object-cover" />
          </span>
          <span className="leading-tight">
            <span className="block whitespace-nowrap font-display text-[1.05rem] sm:text-[1.2rem]">{site.name}</span>
            <span className="block text-[0.8rem] text-ink-soft">{site.kind}</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {links.map(([href, label]) => (
            <Link key={label} href={href} className="text-[0.95rem] text-ink-soft hover:text-ink">
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={site.phoneHref}
            className="inline-flex items-center gap-2 rounded-full bg-tide px-4 py-2.5 text-[0.95rem] font-bold text-paper hover:bg-tide-deep"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">{site.phone}</span>
            <span className="sm:hidden">Call</span>
          </a>
          <button
            type="button"
            className="rounded-full p-2.5 text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <nav id="mobile-nav" aria-label="Main" hidden={!open} className="border-t border-line bg-paper lg:hidden">
        <ul className="mx-auto max-w-6xl px-5 py-2 sm:px-8">
          {links.map(([href, label]) => (
            <li key={label}>
              <Link
                href={href}
                onClick={() => setOpen(false)}
                className="block border-b border-line py-3.5 text-lg last:border-0"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
