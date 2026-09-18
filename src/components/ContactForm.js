"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { site } from "@/lib/site";

const reasons = ["Make a referral", "Ask about openings", "Schedule a tour", "Something else"];
const roles = ["Case manager or care coordinator", "Hospital or clinic staff", "Family member", "Prospective resident", "Other"];

export default function ContactForm({ defaultReason = "Make a referral" }) {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("sending");
    setError("");
    const data = Object.fromEntries(new FormData(event.currentTarget));
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || "Your message didn't send.");
      setStatus("sent");
    } catch (err) {
      setError(err.message);
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-3xl bg-paper p-8 text-center sm:p-12" role="status">
        <CheckCircle2 className="mx-auto h-12 w-12 text-tide" aria-hidden="true" />
        <h3 className="mt-4 text-3xl">Message sent</h3>
        <p className="mx-auto mt-3 max-w-md text-ink-soft">
          Thank you. We&apos;ll call or email you back shortly. If it&apos;s urgent, call us on{" "}
          <a href={site.phoneHref} className="font-bold text-tide">{site.phone}</a>.
        </p>
      </div>
    );
  }

  const field =
    "mt-1.5 w-full rounded-xl border border-line bg-paper px-4 py-3 text-ink placeholder:text-ink-soft/60 focus:border-tide focus:outline-none focus:ring-2 focus:ring-tide/25";

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl bg-paper p-6 shadow-[0_30px_60px_-30px_rgba(15,51,64,0.25)] sm:p-9" noValidate={false}>
      <fieldset>
        <legend className="font-bold">What can we help with?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {reasons.map((r) => (
            <label key={r} className="cursor-pointer">
              <input type="radio" name="reason" value={r} defaultChecked={r === defaultReason} className="peer sr-only" />
              <span className="inline-block rounded-full border-2 border-line px-4 py-2 text-[0.95rem] peer-checked:border-tide peer-checked:bg-tide peer-checked:text-paper peer-focus-visible:outline peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-tide">
                {r}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="block sm:col-span-2">
          <span className="font-bold">Your name</span>
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="block">
          <span className="font-bold">Phone</span>
          <input name="phone" type="tel" autoComplete="tel" className={field} />
        </label>
        <label className="block">
          <span className="font-bold">Email</span>
          <input name="email" type="email" autoComplete="email" className={field} />
        </label>
        <label className="block">
          <span className="font-bold">I am a…</span>
          <select name="role" defaultValue="" className={field}>
            <option value="" disabled>Choose one</option>
            {roles.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="font-bold">Organization</span>
          <input name="organization" placeholder="Optional" autoComplete="organization" className={field} />
        </label>
      </div>
      <label className="mt-5 block">
        <span className="font-bold">Message</span>
        <span className="block text-sm text-ink-soft">
          Please don&apos;t include names, diagnoses or other health information here. We&apos;ll collect those securely when we call you back.
        </span>
        <textarea name="message" rows={4} className={field} />
      </label>

      {/* Honeypot for bots; hidden from people and screen readers. */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      {status === "error" && (
        <p role="alert" className="mt-5 rounded-xl bg-[#fdecec] px-4 py-3 text-[#8a1f1f]">
          {error} Please call us on{" "}
          <a href={site.phoneHref} className="font-bold underline">{site.phone}</a> or email{" "}
          <a href={`mailto:${site.email}`} className="font-bold underline">{site.email}</a>.
        </p>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded-full bg-tide px-8 py-4 font-bold text-paper hover:bg-tide-deep disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
        <p className="text-sm text-ink-soft">We only use your details to reply to you.</p>
      </div>
    </form>
  );
}
