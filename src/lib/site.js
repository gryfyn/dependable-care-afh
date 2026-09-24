// Every client-supplied fact lives here. Anything marked TODO must be
// confirmed with Dependable Care before the site goes live.
// Fields left null or empty are hidden on the site rather than shown as fake values.

export const site = {
  name: "Dependable Care",
  kind: "Residential Treatment Facility",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://dependablecare.com").replace(/\/+$/, ""), // TODO: real domain

  phone: "(123) 456-7890", // TODO: real number
  phoneHref: "tel:+11234567890", // TODO: match phone above
  email: "info@dependablecare.com", // TODO: real inbox that receives tour requests
  fax: "(123) 456-7891", // TODO: real fax (referral packets are faxed); set null to hide

  // Person named on the business card (print/). TODO: real name and credentials.
  contact: { name: "Full Name", title: "Administrator" },

  address: {
    street: "123 Care Lane", // TODO
    city: "Comfort City", // TODO
    region: "OR", // TODO: confirm state
    postal: "00000", // TODO
  },

  licenseNumber: null, // TODO: e.g. "Licensed RTF #12345" — shown in the header bar and footer when set
  founded: null, // TODO: year — shown on the About page when set
  capacity: null, // TODO: licensed number of beds, e.g. 16 — shown when set

  visitingHours: "Tours and visits by appointment", // TODO: confirm
  officeHours: "Phones answered 8am – 8pm, every day", // TODO: confirm
  timezone: "America/Los_Angeles",

  // TODO: real reviews only, with permission. The section stays hidden while this is empty.
  // Shape: { quote: "...", name: "Mary S.", relation: "Case manager" }
  testimonials: [],
};

export const crisisLine = { label: "988 Suicide & Crisis Lifeline", call: "tel:988", text: "sms:988" };

export const fullAddress = `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postal}`;
export const mapsQuery = encodeURIComponent(fullAddress);

export function absoluteUrl(path = "/") {
  return new URL(path, `${site.url}/`).toString();
}
