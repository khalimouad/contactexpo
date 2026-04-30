export type Tier = {
  name: string;
  tagline: string;
  highlight?: boolean;
  before: string[];
  during: string[];
  after: string[];
};

export const TIERS: Tier[] = [
  {
    name: "Platinum",
    tagline: "Visibilité maximale & co-branding",
    highlight: true,
    before: [
      "Logo sur tous les supports promotionnels (affiches, flyers)",
      "Spots TV & radio cobrandés",
      "Bannière + bouton sur le site",
      "15 invitations cocktail",
      "250 invitations visiteurs",
      "Présence à la conférence de lancement",
    ],
    during: [
      "Stand de 24 m²",
      "Discours à l'ouverture",
      "Film institutionnel 3 min (ouverture & gala)",
      "Distribution de gadgets",
      "Logo bandeau salle d'accueil",
      "Double page couleur dans le catalogue",
      "2 conférences / panels animées",
      "25 badges exposants",
    ],
    after: ["Couverture médiatique", "Mentions dans les retombées presse", "Photos & vidéos officielles"],
  },
  {
    name: "Gold",
    tagline: "Présence forte & prise de parole",
    before: [
      "Logo sur supports & affiches",
      "Spots TV & radio",
      "10 invitations cocktail",
      "200 invitations visiteurs",
    ],
    during: [
      "Stand de 18 m²",
      "Discours à l'ouverture",
      "Film 3 min à l'ouverture",
      "Page couleur dans le catalogue",
      "1 conférence",
      "20 badges exposants",
    ],
    after: ["Couverture médiatique"],
  },
  {
    name: "Silver",
    tagline: "Visibilité ciblée",
    before: [
      "Logo sur supports & affiches",
      "Spots TV & radio",
      "7 invitations cocktail",
      "7 invitations gala",
      "150 invitations visiteurs",
    ],
    during: ["Logo sur les bandeaux", "Demi-page dans le catalogue"],
    after: ["Couverture médiatique"],
  },
];

export const WHY_SPONSOR = [
  { title: "Un public de décideurs", text: "Le salon réunit des professionnels et décideurs nationaux et internationaux." },
  { title: "Des opportunités d'affaires concrètes", text: "Rencontrez prospects, partenaires et clients en quelques heures." },
  { title: "Un rayonnement panafricain", text: "Promouvoir votre image de marque à l'international et sur le continent." },
  { title: "Du B-to-B qualifié", text: "Développer des relations B2B avec les marques les plus influentes." },
  { title: "Partager votre expérience", text: "Prendre la parole sur scène et démontrer votre expertise." },
  { title: "Engagement citoyen", text: "Véhiculer l'image d'une institution citoyenne et impliquée." },
];
