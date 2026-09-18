"use client";

import { useState } from "react";
import { site } from "@/lib/site";

// No mail server yet: the form writes a ready-to-send email in the visitor's
// own mail app. Swap handleSubmit for a POST to a form service when one exists.
export default function VisitForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = [
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `Best time to visit: ${data.get("when") || "Flexible"}`,
      "",
      `Who the care is for: ${data.get("about") || "-"}`,
    ].join("\n");
    const subject = `Visit request from ${data.get("name")}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  const field =
    "mt-1.5 w-full rounded-lg border border-line bg-paper px-4 py-3 text-ink placeholder:text-ink-soft/60 focus:border-tide focus:outline-none focus:ring-2 focus:ring-tide/30";

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl bg-paper p-6 shadow-[0_1px_0_var(--color-line)] sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="font-bold">Your name</span>
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="block">
          <span className="font-bold">Phone number</span>
          <input name="phone" type="tel" required autoComplete="tel" className={field} />
        </label>
      </div>
      <label className="mt-5 block">
        <span className="font-bold">When would you like to visit?</span>
        <input name="when" placeholder="e.g. a weekday afternoon" className={field} />
      </label>
      <label className="mt-5 block">
        <span className="font-bold">Who is the care for?</span>
        <span className="block text-sm text-ink-soft">Optional. A line or two about their needs helps us prepare.</span>
        <textarea name="about" rows={4} className={field} />
      </label>
      <button
        type="submit"
        className="mt-6 w-full rounded-full bg-tide px-6 py-3.5 font-bold text-paper hover:bg-tide-deep sm:w-auto"
      >
        Request a visit
      </button>
      <p className="mt-4 text-sm text-ink-soft" aria-live="polite">
        {sent
          ? `Your email app should now be open with the request filled in. Press send there, or call us on ${site.phone}.`
          : "This opens an email to us with your details filled in. We'll call you back to set a time."}
      </p>
    </form>
  );
}
