import { EVENT } from "@/content/event";

const ORG = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Contact Expo Africa",
  url: "https://contactexpo.net",
  logo: "https://contactexpo.net/favicon.svg",
  sameAs: [
    "https://www.facebook.com/contactexpo",
    "https://twitter.com/contactexpo",
    "https://www.linkedin.com/company/contactexpo",
    "https://www.youtube.com/@contactexpo",
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+225-87-41-72-46",
      contactType: "customer service",
      areaServed: "CI",
      availableLanguage: ["French"],
    },
    {
      "@type": "ContactPoint",
      telephone: "+212-603-614-437",
      contactType: "customer service",
      areaServed: "MA",
      availableLanguage: ["French"],
    },
  ],
};

const EVENT_JSON = {
  "@context": "https://schema.org",
  "@type": "BusinessEvent",
  name: `Contact Expo Africa ${EVENT.year} — ${EVENT.edition}ᵉ édition`,
  description: EVENT.hero.sub,
  startDate: EVENT.date,
  endDate: EVENT.date,
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  location: {
    "@type": "Place",
    name: EVENT.venue,
    address: {
      "@type": "PostalAddress",
      addressLocality: EVENT.city,
      addressCountry: "CI",
    },
  },
  organizer: {
    "@type": "Organization",
    name: "Qualivoire Conseil",
    url: "https://contactexpo.net",
  },
  offers: {
    "@type": "Offer",
    url: "https://contactexpo.net/visiter/badge",
    price: "0",
    priceCurrency: "XOF",
    availability: "https://schema.org/InStock",
  },
};

export function JsonLd() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(EVENT_JSON) }} />
    </>
  );
}
