export type Article = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  category: string;
  cover: string;
};

export const ARTICLES: Article[] = [
  {
    slug: "cie-trophee-categorie-innovation",
    title: "Relation clients : la CIE reçoit le trophée « catégorie innovation »",
    date: "2022-09-27",
    excerpt:
      "La Compagnie Ivoirienne d'Électricité a été récompensée pour ses efforts d'innovation dans la relation client lors de l'édition 2022.",
    category: "Trophées",
    cover: "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "qualivoire-conseil-formation-relation-client",
    title: "Performance : Qualivoire Conseil forme en gestion de la relation-client",
    date: "2020-06-23",
    excerpt:
      "Qualivoire Conseil renforce les capacités des managers ivoiriens autour de la culture client et de la performance opérationnelle.",
    category: "Formation",
    cover: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "after-work-relation-client",
    title: "After-Work de la relation client",
    date: "2020-06-23",
    excerpt: "Retour sur la première édition de l'After-Work à Abidjan, un format détendu pour parler de culture client.",
    category: "Événement",
    cover: "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "cote-divoire-1ere-edition-afterwork",
    title: "Côte d'Ivoire : 1ère édition Afterwork de la relation client",
    date: "2020-06-23",
    excerpt: "Le rendez-vous incontournable des managers de l'expérience client à Abidjan.",
    category: "Événement",
    cover: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "marketing-relationnel-relation-client",
    title: "Le marketing relationnel peut-il vraiment aider la relation client ?",
    date: "2020-06-04",
    excerpt: "Analyse des leviers du marketing relationnel pour fidéliser les clients sur la durée.",
    category: "Décryptage",
    cover: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "francais-souhaitent-teletravail",
    title: "Près de 2 Français sur 3 souhaitent davantage télétravailler après la crise",
    date: "2020-04-18",
    excerpt: "Une étude révèle un changement profond du rapport au travail à distance.",
    category: "Études",
    cover: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "amazon-paiement-main",
    title: "Amazon veut remplacer votre carte bancaire par votre main",
    date: "2020-01-24",
    excerpt: "Amazon One veut transformer le paiement en geste : la paume comme carte.",
    category: "Innovation",
    cover: "https://images.unsplash.com/photo-1556742044-3c52d6e88c62?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "92-pourcent-ivoiriens-insatisfaits",
    title: "92 % de la population ivoirienne insatisfaite de la qualité des services clients",
    date: "2019-12-25",
    excerpt: "L'enquête nationale révèle un fossé entre les attentes des clients et la qualité perçue.",
    category: "Études",
    cover: "https://images.unsplash.com/photo-1521791055366-0d553872125f?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "contact-expo-2019-cie-vision-2020",
    title: "Contact Expo 2019 : la CIE expose sa « Vision 2020 »",
    date: "2019-12-25",
    excerpt: "La CIE a partagé ses orientations stratégiques pour les années à venir lors du salon.",
    category: "Édition",
    cover: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "contact-expo-2018-cie-prix-innovation",
    title: "Contact Expo Africa 2018 — la CIE remporte le prix de l'innovation",
    date: "2019-11-01",
    excerpt: "Retour sur l'édition 2018 et les marques distinguées par les Trophées.",
    category: "Trophées",
    cover: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80",
  },
];
