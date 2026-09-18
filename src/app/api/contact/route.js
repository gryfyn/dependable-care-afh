import nodemailer from "nodemailer";

// Sends tour requests and questions to the home's inbox.
// Needs EMAIL_USER, EMAIL_PASSWORD (a Gmail app password) and EMAIL_TO in .env.local.
// Without them it answers 503 and the form offers the phone number and email instead.

const escape = (v = "") =>
  String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

export async function POST(request) {
  let data;
  try {
    data = await request.json();
  } catch {
    return Response.json({ error: "The form could not be read. Please try again." }, { status: 400 });
  }

  const { name, email, phone, reason, forWhom, when, message, company } = data;

  // Honeypot: real people never fill in the hidden "company" field.
  if (company) return Response.json({ ok: true });

  if (!name?.trim() || (!email?.trim() && !phone?.trim())) {
    return Response.json({ error: "Please give your name and a phone number or email so we can reply." }, { status: 400 });
  }

  const { EMAIL_USER, EMAIL_PASSWORD, EMAIL_TO } = process.env;
  if (!EMAIL_USER || !EMAIL_PASSWORD || !EMAIL_TO) {
    return Response.json({ error: "Online messages aren't switched on yet." }, { status: 503 });
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: EMAIL_USER, pass: EMAIL_PASSWORD },
  });

  const rows = [
    ["Name", name],
    ["Phone", phone],
    ["Email", email],
    ["Reason", reason],
    ["Care is for", forWhom],
    ["Preferred visit time", when],
  ]
    .filter(([, v]) => v)
    .map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;color:#46626b">${k}</td><td style="padding:6px 0"><strong>${escape(v)}</strong></td></tr>`)
    .join("");

  try {
    await transporter.sendMail({
      from: `"Dependable Care website" <${EMAIL_USER}>`,
      to: EMAIL_TO,
      replyTo: email || undefined,
      subject: `${reason || "Website enquiry"}: ${name}`,
      html: `<div style="font-family:Arial,sans-serif;max-width:600px;color:#0f3340">
        <h2 style="margin:0 0 16px">New message from the website</h2>
        <table>${rows}</table>
        ${message ? `<p style="margin-top:16px;padding:14px;background:#edf2f0;border-left:3px solid #1b7f86;white-space:pre-wrap">${escape(message)}</p>` : ""}
      </div>`,
    });
    return Response.json({ ok: true });
  } catch (err) {
    console.error("contact form send failed", err);
    return Response.json({ error: "Your message didn't send." }, { status: 502 });
  }
}
