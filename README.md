# Contact Expo Africa — Site web

Refonte du site [contactexpo.net](https://contactexpo.net), le plus grand salon
dédié à la relation client en Côte d'Ivoire (organisé chaque année à Abidjan
par Qualivoire Conseil).

## Stack

- **Next.js 15** (App Router, React Server Components)
- **TypeScript** strict
- **Tailwind CSS 3** + design tokens custom
- **Police Montserrat** (next/font)
- **next/image** sur tous les visuels
- **JSON-LD** Organization + BusinessEvent
- **Sitemap** + **robots.txt** dynamiques
- **Redirects** 301 depuis l'ancienne arbo WordPress
- Optimisé pour le déploiement sur **Vercel** (Fluid Compute, ISR par défaut)

## Crédits photo

Le site officiel `contactexpo.net` est protégé par un challenge anti-bot
qui bloque tout téléchargement automatisé. Les photos affichées ici
proviennent de la couverture presse de l'événement par
[abidjan.net](https://news.abidjan.net) :

- 22 photos de la 5ᵉ édition (ouverture, 2019)
- 34 photos de la 6ᵉ édition (octobre 2022, Radisson Blu)

À remplacer par les photos officielles de Qualivoire Conseil avant la
mise en production. Tous les visuels sont stockés dans `public/images/`
et référencés via `content/photos.ts` pour faciliter la substitution.

## Palette

Couleurs extraites du site officiel + drapeau ivoirien :

- `brand-500` `#267A48` — vert forêt (couleur principale, échantillonnée
  depuis l'écran de chargement de contactexpo.net `rgb(38, 122, 72)`)
- `accent-500` `#F77F00` — orange Côte d'Ivoire
- `ink-*` — gris neutres pour le texte et les surfaces

## Démarrer en local

```bash
npm install
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build && npm run start
```

## Déploiement Vercel

```bash
vercel
```

Pas de variables d'environnement requises pour le rendu actuel
(les formulaires sont des stubs côté client — à brancher sur Resend ou
similaire en Server Actions).

## Architecture

```
app/
  page.tsx                       # Accueil
  edition/[year]/                # Hub par édition + programme/speakers/recap
  trophees/                      # Trophées + lauréats par année + candidater
  sponsoriser/                   # Pourquoi + Formules
  exposer/                       # Qui expose + Secteurs
  visiter/                       # Badge + Pass VIP + Infos pratiques
  assises/                       # Assises de la relation client
  after-work/                    # After Work
  tendances/                     # Tendances RC + téléchargement rapport
  articles/                      # Blog + article détail (SSG)
  contact/                       # Formulaire + bureaux MA/CI
  carriere/                      # Offres + candidature
  mentions-legales/
  politique-confidentialite/
  sitemap.ts
  robots.ts
components/                      # Header, Footer, Hero, formulaires…
content/                         # Données structurées (laureates, agenda…)
public/favicon.svg
```

## À brancher avant la mise en production

- **Formulaires** (badge, contact, newsletter, tendances) → Server Actions +
  Resend (ou alternative SMTP) + Vercel BotID anti-spam
- **Photos officielles** → remplacer les visuels Unsplash par les photos
  fournies par Qualivoire Conseil dans `public/`
- **Articles** → migration MDX du blog WordPress (10 stubs en place)
- **Vercel Analytics** + Speed Insights
