import { Atkinson_Hyperlegible, Young_Serif } from "next/font/google";
import "./globals.css";

// Atkinson Hyperlegible was designed for low-vision readers; many of the
// people reading this site are older adults or their worried families.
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
  title: "Dependable Care | Adult Family Home",
  description:
    "Dependable Care is an adult family home: a few residents living in a real house, with caregivers there around the clock who know each of them by name.",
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
