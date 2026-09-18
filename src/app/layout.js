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
  title: "Dependable Care | Residential Treatment Facility",
  description:
    "Dependable Care is a 24-hour residential treatment facility helping adults living with mental illness stabilize, build life skills and move toward independent living.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${atkinson.variable} ${youngSerif.variable}`}>
      <body>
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
