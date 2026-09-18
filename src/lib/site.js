// Every client-supplied fact lives here. Anything marked TODO must be
// confirmed with Dependable Care before the site goes live.
// Fields left null are hidden on the site rather than shown as fake values.

export const site = {
  name: "Dependable Care",
  kind: "Adult Family Home",

  phone: "(123) 456-7890", // TODO: real number
  phoneHref: "tel:+11234567890", // TODO: match phone above
  email: "info@dependablecare.com", // TODO: real inbox that receives tour requests

  address: {
    street: "123 Care Lane", // TODO
    city: "Comfort City", // TODO
    region: "WA", // TODO: confirm state
    postal: "00000", // TODO
  },

  licenseNumber: null, // TODO: e.g. "AFH License #751234" — shown in footer when set
  founded: null, // TODO: year — shown in the intro when set

  visitingHours: "Visits by appointment, 7 days a week", // TODO: confirm
  timezone: "America/Los_Angeles",
};

export const fullAddress = `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postal}`;
