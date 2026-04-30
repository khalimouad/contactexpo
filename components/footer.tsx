import Link from "next/link";
import { Logo } from "./logo";
import { NewsletterForm } from "./newsletter-form";

const cols: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Le salon",
    links: [
      { label: "Édition 2024", href: "/edition/2024" },
      { label: "Programme", href: "/edition/2024/programme" },
      { label: "Speakers", href: "/edition/2024/speakers" },
      { label: "Recap édition 2023", href: "/edition/2023/recap" },
    ],
  },
  {
    title: "Participer",
    links: [
      { label: "Badge participant", href: "/visiter/badge" },
      { label: "Pass VIP", href: "/visiter/pass-vip" },
      { label: "Infos pratiques", href: "/visiter/infos-pratiques" },
      { label: "Carrière", href: "/carriere" },
    ],
  },
  {
    title: "Trophées & Assises",
    links: [
      { label: "Trophées Élites", href: "/trophees" },
      { label: "Lauréats 2023", href: "/trophees/2023/laureats" },
      { label: "Assises", href: "/assises" },
      { label: "After Work", href: "/after-work" },
      { label: "Tendances", href: "/tendances" },
    ],
  },
  {
    title: "Entreprises",
    links: [
      { label: "Pourquoi sponsoriser", href: "/sponsoriser/pourquoi" },
      { label: "Formules de sponsoring", href: "/sponsoriser/formules" },
      { label: "Qui expose ?", href: "/exposer/qui-expose" },
      { label: "Secteurs concernés", href: "/exposer/secteurs" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-24 bg-ink-900 text-white">
      <div className="container-page grid gap-12 py-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo variant="light" />
          <p className="mt-5 max-w-sm text-sm text-white/70">
            Le plus grand salon entièrement dédié à la relation client en Côte d&apos;Ivoire. Organisé chaque année à
            Abidjan par Qualivoire Conseil.
          </p>
          <div className="mt-6">
            <p className="eyebrow-light">Restons en contact</p>
            <NewsletterForm className="mt-3 max-w-sm" />
          </div>
          <div className="mt-8 flex gap-3">
            {(
              [
                { label: "Facebook", path: "M22 12a10 10 0 10-11.6 9.9v-7H8v-3h2.4V9.7c0-2.4 1.4-3.7 3.6-3.7 1 0 2.1.2 2.1.2v2.3h-1.2c-1.2 0-1.5.7-1.5 1.5V12h2.6l-.4 3h-2.2v7A10 10 0 0022 12z" },
                { label: "Twitter", path: "M22 5.8c-.7.3-1.5.6-2.4.7.9-.5 1.5-1.3 1.8-2.3-.8.5-1.7.8-2.7 1A4.2 4.2 0 0011.5 9a12 12 0 01-8.7-4.4 4.3 4.3 0 001.3 5.7 4.2 4.2 0 01-1.9-.5v.1c0 2 1.4 3.7 3.4 4.1a4.2 4.2 0 01-1.9.1 4.3 4.3 0 004 3 8.5 8.5 0 01-6.3 1.8 12 12 0 006.5 1.9c7.8 0 12.1-6.5 12.1-12.1V8c.8-.6 1.5-1.4 2-2.2z" },
                { label: "LinkedIn", path: "M19 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2zM8.3 18.3H5.7V10h2.6v8.3zM7 8.8a1.5 1.5 0 110-3 1.5 1.5 0 010 3zm11.3 9.5h-2.6V14c0-1-.4-1.7-1.4-1.7-.8 0-1.2.5-1.4 1-.1.2-.1.5-.1.7v4.3H10s0-7 0-7.7h2.6v1.1c.3-.5 1-1.3 2.5-1.3 1.8 0 3.2 1.2 3.2 3.7v4.2z" },
                { label: "YouTube", path: "M21.6 7.2a2.5 2.5 0 00-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 002.4 7.2 26 26 0 002 12a26 26 0 00.4 4.8 2.5 2.5 0 001.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 001.8-1.8A26 26 0 0022 12a26 26 0 00-.4-4.8zM10 15V9l5 3-5 3z" },
              ] as const
            ).map((s) => (
              <a
                key={s.label}
                href="#"
                aria-label={s.label}
                className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white/80 transition-colors hover:bg-accent-500 hover:text-white"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d={s.path} />
                </svg>
              </a>
            ))}
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
          {cols.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-accent-300">{col.title}</h3>
              <ul className="mt-4 space-y-2 text-sm">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-white/75 transition-colors hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page grid gap-6 py-8 text-sm text-white/70 md:grid-cols-3">
          <div>
            <p className="font-semibold text-white">Bureau Côte d&apos;Ivoire</p>
            <p className="mt-1">02 BP 405 Abidjan 02</p>
            <p>+225 87 41 72 46</p>
            <p>
              <a className="hover:text-white" href="mailto:info@contactexpo.net">
                info@contactexpo.net
              </a>
            </p>
          </div>
          <div>
            <p className="font-semibold text-white">Bureau Maroc</p>
            <p className="mt-1">34 Bd Chefchaouni, Aïn Sebaa, Casablanca</p>
            <p>+212 603 614 437</p>
            <p>
              <a className="hover:text-white" href="mailto:qualivoire@qualivoire.com">
                qualivoire@qualivoire.com
              </a>
            </p>
          </div>
          <div className="md:text-right">
            <p>Lun–Ven · 9:00–18:30</p>
            <p className="mt-1">© {new Date().getFullYear()} Qualivoire Conseil</p>
            <div className="mt-2 flex gap-4 md:justify-end">
              <Link href="/mentions-legales" className="hover:text-white">
                Mentions légales
              </Link>
              <Link href="/politique-confidentialite" className="hover:text-white">
                Confidentialité
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
