import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "contactexpo.net" },
    ],
  },
  async redirects() {
    return [
      { source: "/trophees-elites-de-la-relation-client-en-cote-divoire", destination: "/trophees", permanent: true },
      { source: "/laureats-des-trophees-elites-de-la-relation-client-2023", destination: "/trophees/2023/laureats", permanent: true },
      { source: "/formules-de-sponsoring", destination: "/sponsoriser/formules", permanent: true },
      { source: "/pourquoi-sponsoriser", destination: "/sponsoriser/pourquoi", permanent: true },
      { source: "/qui-expose", destination: "/exposer/qui-expose", permanent: true },
      { source: "/les-secteurs-dactivites-concernes", destination: "/exposer/secteurs", permanent: true },
      { source: "/badge-participant", destination: "/visiter/badge", permanent: true },
      { source: "/contacter-nous", destination: "/contact", permanent: true },
      { source: "/programme-de-ledition-2023", destination: "/edition/2023/programme", permanent: true },
      { source: "/assises-de-la-relation-client", destination: "/assises", permanent: true },
      { source: "/resultats-des-tendances-de-la-relation-client-en-cote-divoire", destination: "/tendances", permanent: true },
      { source: "/after-work-de-la-relation-client-a-abidjan", destination: "/after-work", permanent: true },
      { source: "/sponsoriser", destination: "/sponsoriser/pourquoi", permanent: false },
      { source: "/exposer", destination: "/exposer/qui-expose", permanent: false },
      { source: "/visiter", destination: "/visiter/badge", permanent: false },
    ];
  },
};

export default nextConfig;
