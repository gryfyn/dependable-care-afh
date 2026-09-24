import { site, absoluteUrl } from "@/lib/site";
import { nav } from "@/lib/content";

export const defaultTitle = `${site.name} | Residential Mental Health Treatment in ${site.address.city}, ${site.address.region}`;
export const description = "Dependable Care provides adult mental health residential treatment in Oregon, with 24-hour support, daily life skills and a transition to independent living.";
const organizationId = absoluteUrl("/#organization");
const socialImage = { url: absoluteUrl("/opengraph-image"), width: 1200, height: 630, alt: `${site.name} — ${site.kind}` };

export function pageMetadata(title, description, path) {
  // `title` may be { absolute } to bypass the template (the home page sits in the root segment).
  const socialTitle = typeof title === "string" ? title : title.absolute;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: site.name, locale: "en_US", title: socialTitle, description, url: absoluteUrl(path), images: [socialImage] },
    twitter: { card: "summary_large_image", title: socialTitle, description, images: [absoluteUrl("/twitter-image")] },
  };
}

// Only accept explicit Schema.org opening-hours strings. Phone availability
// and appointment-only visits do not establish facility opening hours.
function openingHours(value) {
  const entries = Array.isArray(value) ? value : [value];
  const pattern = /^(?:Mo|Tu|We|Th|Fr|Sa|Su)(?:(?:-|,)(?:Mo|Tu|We|Th|Fr|Sa|Su))* (?:[01]\d|2[0-3]):[0-5]\d-(?:[01]\d|2[0-3]):[0-5]\d$/;
  return entries.length && entries.every((entry) => typeof entry === "string" && pattern.test(entry)) ? entries : undefined;
}

export const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalBusiness", "@id": organizationId,
      name: site.name, url: site.url,
      logo: absoluteUrl("/assets/logo-mark.png"), image: absoluteUrl("/opengraph-image"),
      telephone: site.phone || undefined, email: site.email || undefined, faxNumber: site.fax || undefined,
      address: { "@type": "PostalAddress", streetAddress: site.address.street || undefined, addressLocality: site.address.city || undefined, addressRegion: site.address.region || undefined, postalCode: site.address.postal || undefined },
      areaServed: "Oregon", medicalSpecialty: "Psychiatric",
      openingHours: openingHours(site.openingHours),
    },
    { "@type": "WebSite", "@id": absoluteUrl("/#website"), name: site.name, url: site.url, publisher: { "@id": organizationId }, inLanguage: "en-US" },
  ],
};

export function breadcrumb(path) {
  return {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [["/", "Home"], nav.find(([href]) => href === path)].map(([href, name], index) => ({
      "@type": "ListItem", position: index + 1, name, item: absoluteUrl(href),
    })),
  };
}

export function faqSchema(faqs) {
  return { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) };
}

export function serviceSchemas(groups) {
  return groups.map((group) => ({
    "@context": "https://schema.org", "@type": "Service", "@id": absoluteUrl(`/services#${group.id}`),
    name: group.title, description: group.summary, url: absoluteUrl("/services"),
    provider: { "@id": organizationId }, areaServed: "Oregon",
  }));
}
