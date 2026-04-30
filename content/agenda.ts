export type AgendaItem = {
  start: string;
  end?: string;
  title: string;
  type?: "plenary" | "panel" | "ceremony" | "break" | "keynote" | "open";
  speakers?: string[];
};

export const AGENDA_2024: AgendaItem[] = [
  { start: "08:00", end: "08:45", title: "Accueil, installation, inauguration officielle", type: "open" },
  { start: "09:00", end: "09:30", title: "Allocutions d'ouverture", type: "plenary" },
  { start: "09:30", end: "10:00", title: "Présentation des résultats de l'enquête sur les tendances 2024", type: "plenary" },
  { start: "10:00", end: "11:15", title: "Remise des Trophées Élite de la relation client", type: "ceremony" },
  { start: "11:15", end: "11:30", title: "Keynote Speaker", type: "keynote" },
  {
    start: "11:30",
    end: "12:45",
    title: "Panel 1 — Diagnostic et management de l'expérience client",
    type: "panel",
    speakers: ["Akré Octavie", "Toussaint Adjo (IPCE Partners)", "Magali Iovino"],
  },
  { start: "12:45", end: "13:45", title: "Pause déjeuner", type: "break" },
  {
    start: "14:00",
    end: "15:15",
    title: "Panel 2 — La symétrie des attentions",
    type: "panel",
    speakers: ["Léonce Gbédjé", "Mireille Kouakou Agiloya", "Marie Joséphe Koutouan"],
  },
  { start: "15:15", end: "15:30", title: "Pause café", type: "break" },
  {
    start: "15:30",
    end: "17:00",
    title: "Panel 3 — Humaniser et automatiser la relation client",
    type: "panel",
    speakers: ["Jean-Patrick Ehouman", "Laurence N'Guessan", "Maïmouna Sène", "Josée Dongui"],
  },
  { start: "17:15", title: "Clôture & cocktail networking", type: "ceremony" },
];

export const SPEAKERS = [
  { name: "Akré Octavie", role: "Experte Expérience Client", company: "" },
  { name: "Toussaint Adjo", role: "Founder", company: "IPCE Partners" },
  { name: "Magali Iovino", role: "Speaker", company: "" },
  { name: "Léonce Gbédjé", role: "Speaker", company: "" },
  { name: "Mireille Kouakou", role: "Founding Partner", company: "Agiloya Afrique" },
  { name: "Marie Joséphe Koutouan", role: "Speaker", company: "" },
  { name: "Jean-Patrick Ehouman", role: "Speaker", company: "" },
  { name: "Laurence N'Guessan", role: "Speaker", company: "" },
  { name: "Maïmouna Sène", role: "Speaker", company: "" },
  { name: "Josée Dongui", role: "Speaker", company: "" },
];
