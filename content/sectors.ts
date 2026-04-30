export type Sector = { name: string; icon: string; items: string[] };

export const SECTORS: Sector[] = [
  {
    name: "Téléservices",
    icon: "headset",
    items: [
      "Centres d'appels",
      "Études marketing & relation client",
      "Saisie & traitement de données",
      "Création de noms de marque",
      "Réunions consommateurs",
      "Achat / location de fichiers",
      "E-marketing, digital, mobile, direct",
      "Programmes de fidélisation",
    ],
  },
  {
    name: "Finance",
    icon: "bank",
    items: [
      "Conseil & formation banque/assurance",
      "Comptabilité, audit, trésorerie",
      "Paie, déclaration fiscale, recouvrement",
      "Affacturage, assurance-crédit",
      "Optimisation des coûts",
      "Terminaux & périphériques mobiles",
    ],
  },
  {
    name: "IT",
    icon: "chip",
    items: [
      "Conseil, audit, formation",
      "Réseaux, sécurité, stockage",
      "Authentification & filtrage",
      "Messagerie, hébergement, infogérance",
      "Cloud, collaboratif, datacenter",
      "BI, ERP, CRM, virtualisation",
      "E-commerce",
    ],
  },
  {
    name: "RH",
    icon: "users",
    items: ["Recrutement, conseil RH", "Paie & administratif", "Intérim"],
  },
  {
    name: "Logistique",
    icon: "truck",
    items: ["Véhicule d'entreprise", "Messagerie, géolocalisation", "Gestion de flotte", "Traçabilité, RFID"],
  },
  {
    name: "Télécommunication",
    icon: "antenna",
    items: [
      "Opérateurs, téléphonie, visioconférence",
      "VOIP, TOIP, fibres optiques",
      "Applications & bureaux mobiles",
      "Terminaux & périphériques",
    ],
  },
  {
    name: "Autres services",
    icon: "concierge",
    items: [
      "Accueil",
      "Coursiers, nettoyage, sécurité, crèche",
      "Courrier, transfert",
      "Voyages, restauration, catering",
      "Mobilier & aménagement de bureau",
    ],
  },
];

export const EXHIBITORS = [
  { name: "Assurance, Banque & Finance", desc: "Banques, compagnies d'assurance, fintech, courtiers." },
  { name: "Communication, marketing & publicité", desc: "Agences digitales, brand content, RP, événementiel." },
  { name: "Recrutement, formation, audit & conseil", desc: "Cabinets RH, sociétés d'études, conseil organisationnel." },
  { name: "Télécoms, TIC & solutions logicielles", desc: "Opérateurs, éditeurs SaaS/CRM, intégrateurs." },
  { name: "Centres d'appels & télémarketing", desc: "BPO, prestataires multi-canal, formation agents." },
  { name: "Matériel IT, télécom & bureautique", desc: "Constructeurs, distributeurs, équipementiers." },
];
