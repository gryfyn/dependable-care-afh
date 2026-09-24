import { site } from "@/lib/site";
import { defaultTitle, description, siteSchema } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { Atkinson_Hyperlegible, Young_Serif } from "next/font/google";
import "./globals.css";

// Atkinson Hyperlegible was designed for maximum legibility, which matters for
// readers under stress or reading on a phone in a hospital corridor.
const atkinson = Atkinson_Hyperlegible({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-atkinson",
});

const youngSerif = Young_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-young-serif",
});

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: defaultTitle, template: "%s | Dependable Care" },
  description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: { type: "website", siteName: site.name, locale: "en_US", url: site.url, title: defaultTitle, description },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: true },
  ...(process.env.GOOGLE_SITE_VERIFICATION ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } } : {}),
};

export const viewport = { themeColor: "#0f3340" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${atkinson.variable} ${youngSerif.variable}`}>
      <body>
        <JsonLd data={siteSchema} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-paper focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
