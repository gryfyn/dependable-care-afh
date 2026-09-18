"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";

const links = [
  ["#home", "Home"],
  ["#services", "Services"],
  ["#home", "Our Home"],
  ["#admissions", "Admissions"],
  ["#contact", "Contact"],
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className="fixed left-0 right-0 top-0 z-50">
        <div
          className="hidden border-b border-white/35 px-6 py-2 text-[11px] font-medium uppercase tracking-[0.12em] text-secondary/55 backdrop-blur-xl transition-all duration-300 md:block"
          style={{
            maxHeight: scrolled ? 0 : 36,
            opacity: scrolled ? 0 : 1,
            paddingTop: scrolled ? 0 : 8,
            paddingBottom: scrolled ? 0 : 8,
            overflow: "hidden",
            background: "rgba(255,255,255,0.54)",
          }}
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between">
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 bg-primary" />
              Licensed residential care
            </span>
            <span className="text-secondary/40">
              Family-centered support, day and night
            </span>
          </div>
        </div>

        <nav
          className="border-b px-4 backdrop-blur-2xl transition-all duration-300 sm:px-6 lg:px-10"
          style={{
            background: scrolled
              ? "rgba(255,255,255,0.82)"
              : "rgba(255,255,255,0.62)",
            borderColor: scrolled
              ? "rgba(12,76,107,0.14)"
              : "rgba(255,255,255,0.46)",
            boxShadow: scrolled
              ? "0 16px 42px rgba(12,76,107,0.10)"
              : "0 1px 20px rgba(12,76,107,0.05)",
          }}
        >
          <div
            className="mx-auto flex max-w-7xl items-center justify-between transition-all duration-300"
            style={{ minHeight: scrolled ? 64 : 76 }}
          >
            <Link href="/" className="flex min-w-0 items-center gap-3">
              <Image
                src="/assets/logo.png"
                alt="Dependable Care logo"
                width={48}
                height={48}
                className="h-11 w-11 object-contain sm:h-12 sm:w-12"
                priority
              />
              <span className="min-w-0 leading-tight">
                <strong className="block truncate font-serif text-xl font-normal text-secondary">
                  Dependable Care
                </strong>
                <small className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-primary">
                  Residential Center
                </small>
              </span>
            </Link>

            <div className="hidden items-center gap-1 lg:flex">
              {links.map(([href, label]) => {
                const active = pathname === "/" && href === "#home";
                return (
                  <Link
                    key={label}
                    href={href}
                    className="relative px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.11em] text-secondary/60 transition hover:text-secondary"
                  >
                    <span>{label}</span>
                    <span
                      className="absolute bottom-0 left-1/2 h-px -translate-x-1/2 bg-primary transition-all"
                      style={{ width: active ? "54%" : "0%" }}
                    />
                  </Link>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <a
                href="tel:1234567890"
                className="hidden items-center gap-2 bg-primary px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.09em] text-white shadow-lg shadow-primary/20 transition hover:bg-primary/90 sm:flex"
              >
                <Phone className="h-3.5 w-3.5" />
                Call Now
              </a>
              <button
                type="button"
                aria-label="Toggle navigation"
                aria-expanded={open}
                onClick={() => setOpen((value) => !value)}
                className="flex h-10 w-10 items-center justify-center border border-secondary/15 bg-white/70 text-secondary lg:hidden"
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          <div
            className="overflow-hidden transition-all duration-300 lg:hidden"
            style={{ maxHeight: open ? 360 : 0 }}
          >
            <div className="border-t border-secondary/10 py-3">
              {links.map(([href, label]) => (
                <Link
                  key={label}
                  href={href}
                  onClick={() => setOpen(false)}
                  className="block border-l-2 border-transparent px-4 py-3 text-[13px] font-semibold uppercase tracking-[0.1em] text-secondary/65 hover:border-primary hover:bg-primary/5 hover:text-secondary"
                >
                  {label}
                </Link>
              ))}
              <a
                href="tel:1234567890"
                className="mx-4 mt-2 flex items-center justify-center gap-2 bg-primary px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.09em] text-white"
              >
                <Phone className="h-3.5 w-3.5" />
                (123) 456-7890
              </a>
            </div>
          </div>
        </nav>
      </header>
      <div aria-hidden className="h-[76px] md:h-[112px]" />
    </>
  );
}
