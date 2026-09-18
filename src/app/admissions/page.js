import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const steps = [
  ["1", "Initial conversation", "We learn about care needs, routines, preferences, and family priorities."],
  ["2", "Home tour", "Families visit the residence, see the shared spaces, and ask detailed questions."],
  ["3", "Care planning", "We align support, safety needs, daily rhythms, communication, and move-in timing."],
  ["4", "Supported transition", "Residents are welcomed with steady communication and a calm move-in process."],
];

export default function AdmissionsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <section className="bg-muted px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="mb-5 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
                <span className="h-px w-8 bg-primary" />
                Admissions
              </p>
              <h1 className="font-serif text-[clamp(3rem,7vw,6rem)] font-light leading-none text-secondary">
                A clear path
                <br />
                into care.
              </h1>
              <p className="mt-7 max-w-xl text-[15px] leading-8 text-secondary/58">
                We guide families through each decision with practical answers,
                thoughtful planning, and a transition process centered on comfort.
              </p>
              <Link
                href="/#contact"
                className="mt-9 inline-flex bg-primary px-8 py-4 text-[12px] font-bold uppercase tracking-[0.12em] text-white transition hover:bg-primary/90"
              >
                Schedule a Tour
              </Link>
            </div>

            <div className="border border-border bg-white">
              {steps.map(([number, title, text]) => (
                <article
                  key={number}
                  className="grid gap-5 border-b border-border p-6 last:border-b-0 sm:grid-cols-[70px_1fr] sm:p-8"
                >
                  <span className="font-serif text-5xl font-light leading-none text-primary">
                    {number}.
                  </span>
                  <div>
                    <h2 className="font-serif text-3xl font-normal text-secondary">{title}</h2>
                    <p className="mt-3 text-sm leading-7 text-secondary/56">{text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
