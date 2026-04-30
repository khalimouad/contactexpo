// Photos of the actual Contact Expo Africa event, sourced from
// abidjan.net press coverage (5th edition 2019 + 6th edition 2022)
// since the official site contactexpo.net is behind an anti-bot wall.

const I = (name: string) => `/images/${name}`;

export const PHOTOS = {
  // ---------- Home ----------
  heroBg: I("cea-2022-23.jpg"), // wide audience shot, plenary
  heroCard: I("cea-2022-11.jpg"), // 4 hostesses with CEA + Qualivoire backdrop
  about: I("cea-2022-27.jpg"), // stage with "Expérience client omnicanale" panel
  cta: I("cea-2022-23.jpg"),

  // ---------- Trophées ----------
  trophyCeremony: I("cea-2022-01.jpg"), // trophy handover (sponsor)
  trophyCeremonyAlt: I("cea-2022-19.jpg"),
  trophyTeaserBg: I("cea-2022-01.jpg"),

  // ---------- Edition / Programme / Speakers ----------
  programmeStage: I("cea-2022-27.jpg"),
  audience: I("cea-2022-06.jpg"),
  editionHero: I("cea-2022-23.jpg"),

  // ---------- Recap ----------
  recap: [
    I("cea-2022-23.jpg"),
    I("cea-2022-27.jpg"),
    I("cea-2022-11.jpg"),
    I("cea-2022-06.jpg"),
    I("cea-2022-01.jpg"),
    I("cea-2022-15.jpg"),
    I("cea-2022-09.jpg"),
    I("cea-2022-21.jpg"),
    I("cea-2019-0010.jpg"),
  ],
  recap2019: [
    I("cea-2019-0001.jpg"),
    I("cea-2019-0006.jpg"),
    I("cea-2019-0010.jpg"),
    I("cea-2019-0014.jpg"),
    I("cea-2019-0017.jpg"),
    I("cea-2019-0020.jpg"),
  ],

  // ---------- Sponsor / Exposer ----------
  sponsor: I("cea-2022-15.jpg"),
  exhibitor: I("cea-2022-09.jpg"),

  // ---------- Assises / Tendances / After Work ----------
  assises: I("cea-2022-06.jpg"),
  tendances: I("cea-2022-27.jpg"),
  afterWork: I("cea-2019-0010.jpg"),

  // ---------- Speakers (used as fallback portraits in the home grid) ----------
  speakerStage: [
    I("cea-2022-27.jpg"),
    I("cea-2022-11.jpg"),
    I("cea-2022-01.jpg"),
    I("cea-2019-0006.jpg"),
    I("cea-2019-0014.jpg"),
  ],

  // ---------- Articles ----------
  articleCovers: [
    I("cea-2022-01.jpg"),
    I("cea-2022-23.jpg"),
    I("cea-2019-0010.jpg"),
    I("cea-2019-0014.jpg"),
    I("cea-2022-27.jpg"),
    I("cea-2019-0017.jpg"),
    I("cea-2022-15.jpg"),
    I("cea-2022-09.jpg"),
    I("cea-2019-0006.jpg"),
    I("cea-2019-0020.jpg"),
  ],
} as const;
