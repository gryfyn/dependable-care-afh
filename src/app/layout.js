import "./globals.css";

export const metadata = {
  title: "Dependable Care - Residential Center",
  description:
    "Providing compassionate, professional residential care services for seniors and individuals with special needs.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
