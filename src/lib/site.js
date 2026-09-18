// Every client-supplied fact lives here. Anything marked TODO must be
// confirmed with Dependable Care before the site goes live.
// Fields left null or empty are hidden on the site rather than shown as fake values.

export const site = {
  name: "Dependable Care",
  kind: "Adult Family Home",
  url: "https://dependablecare.com", // TODO: real domain

  phone: "(123) 456-7890", // TODO: real number
  phoneHref: "tel:+11234567890", // TODO: match phone above
  email: "info@dependablecare.com", // TODO: real inbox that receives tour requests

  address: {
    street: "123 Care Lane", // TODO
    city: "Comfort City", // TODO
    region: "OR", // TODO: confirm state
    postal: "00000", // TODO
  },

  licenseNumber: null, // TODO: e.g. "Licensed AFH #12345" — shown in the header bar and footer when set
  founded: null, // TODO: year — shown on the About page when set
  capacity: null, // TODO: licensed number of residents, e.g. 5 — shown when set

  visitingHours: "Visits by appointment, 7 days a week", // TODO: confirm
  officeHours: "Phones answered 8am – 8pm, every day", // TODO: confirm
  timezone: "America/Los_Angeles",

  // TODO: real reviews only, with permission. The section stays hidden while this is empty.
  // Shape: { quote: "...", name: "Mary S.", relation: "Daughter of a resident" }
  testimonials: [],
};

export const fullAddress = `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postal}`;
export const mapsQuery = encodeURIComponent(fullAddress);
