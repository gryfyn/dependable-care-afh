# Technical SEO

All six pages have unique search titles and descriptions, canonical URLs, Open Graph and Twitter metadata. The root supplies the title template, metadata base, crawler directives, application name, telephone detection, optional Google verification and ink theme color. Page titles are at most 60 characters including the brand template; descriptions are 140–160 characters. The requested location-based root default is intentionally longer and updates from `site.address`.

Server-rendered JSON-LD includes MedicalBusiness and WebSite nodes, breadcrumbs on every inner page, services from `serviceGroups`, and referral FAQs from the same `faqs` array displayed on the page. Null fields are omitted and script content is escaped. Facility opening hours are included only if `site.openingHours` contains explicit Schema.org strings (for example `Mo-Fr 09:00-17:00`); phone availability and appointment text are not treated as opening hours.

Social images are generated at 1200 × 630 using the existing local cross logo, palette and address, without network fetches. The web manifest references the existing icons. Sitemap entries retain their priorities and include a generation date. Production robots disallows `/api/`; Vercel preview robots disallows the entire site. This crawler directive is not access control. Existing descriptive and decorative image alternatives and one H1 per page are preserved. No photos were changed.

## Environment variables

- `NEXT_PUBLIC_SITE_URL`: final public HTTPS origin, such as `https://your-domain.example`. Trailing slashes are removed. The current TODO domain in `src/lib/site.js` is the fallback. All absolute URLs derive from this value; rebuild after changing it.
- `GOOGLE_SITE_VERIFICATION`: optional Google HTML verification token (not the entire meta tag). Omitted when unset. DNS verification for a Domain property does not require this token.
- `VERCEL_ENV`: supplied by Vercel; `preview` selects the full robots disallow.

## Go-live checklist

1. Buy the domain.
2. Add the domain to the Vercel project and configure its DNS records.
3. Set `NEXT_PUBLIC_SITE_URL` in the production environment and optionally `GOOGLE_SITE_VERIFICATION`, then rebuild and deploy.
4. Redirect `dependablecare.vercel.app` permanently to the primary domain, preserving paths. Settle on one primary hostname and redirect alternatives.
5. Add a Google Search Console **Domain property** and verify it via DNS TXT.
6. Submit `/sitemap.xml` in Search Console. Check production canonicals, robots, social images and structured data on the final domain.
7. Set up Google Business Profile with identical name, address and phone (NAP).
8. Fill and verify all TODOs in `src/lib/site.js`, including domain, city, address, phone, fax, email and hours, before allowing indexing. These placeholders also populate metadata and structured data; no real client values have been invented.

Structured data describes the visible site content; search engines determine eligibility and appearance of rich results.
