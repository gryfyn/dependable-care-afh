import Image from "next/image";
import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-secondary py-16 text-secondary-foreground">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-12 grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="mb-4 flex items-center gap-3">
              <Image
                src="/assets/logo.png"
                alt="Dependable Care Logo"
                width={48}
                height={48}
                className="h-12 w-12 object-contain"
                priority
              />
              <div>
                <h3 className="font-serif text-xl font-normal">Dependable Care</h3>
                <p className="text-sm opacity-80">Residential Center</p>
              </div>
            </div>

            <p className="max-w-sm text-sm leading-relaxed opacity-80">
              Providing compassionate, quality residential care where loved ones
              receive dependable support in a warm home setting.
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">Quick Links</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>
                <a href="#home" className="transition-opacity hover:opacity-100">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="transition-opacity hover:opacity-100">
                  Our Services
                </a>
              </li>
              <li>
                <a href="#admissions" className="transition-opacity hover:opacity-100">
                  Admissions
                </a>
              </li>
              <li>
                <a href="#contact" className="transition-opacity hover:opacity-100">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">Contact</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>123 Care Lane</li>
              <li>Comfort City, CA 90210</li>
              <li>(123) 456-7890</li>
              <li>info@dependablecare.com</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-secondary-foreground/20 pt-8 md:flex-row">
          <p className="text-sm opacity-80">
            Copyright {new Date().getFullYear()} Dependable Care Residential Center. All rights reserved.
          </p>
          <p className="flex items-center gap-1 text-sm opacity-80">
            Made with <Heart className="h-4 w-4 text-accent" /> for our community
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
