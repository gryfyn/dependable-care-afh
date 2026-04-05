import Image from "next/image";
import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/assets/logo.png"
                alt="Dependable Care Logo"
                width={48}
                height={48}
                className="h-12 w-12"
                priority
              />
              <div>
                <h3 className="text-lg font-display font-semibold">
                  Dependable Care
                </h3>
                <p className="text-sm opacity-80">
                  Residential Center
                </p>
              </div>
            </div>

            <p className="text-sm opacity-80 max-w-sm leading-relaxed">
              Providing compassionate, quality residential care for over 30
              years. Where your loved ones become part of our family.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>
                <a href="#home" className="hover:opacity-100 transition-opacity">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="hover:opacity-100 transition-opacity">
                  Our Services
                </a>
              </li>
              <li>
                <a href="#about" className="hover:opacity-100 transition-opacity">
                  About Us
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:opacity-100 transition-opacity">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>123 Care Lane</li>
              <li>Comfort City, CA 90210</li>
              <li>(123) 456-7890</li>
              <li>info@dependablecare.com</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm opacity-80">
            © {new Date().getFullYear()} Dependable Care Residential Center. All rights reserved.
          </p>
          <p className="text-sm opacity-80 flex items-center gap-1">
            Made with <Heart className="h-4 w-4 text-accent" /> for our community
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
