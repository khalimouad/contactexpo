import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { AGENDA_2024, SPEAKERS } from "@/content/agenda";
import { EVENT } from "@/content/event";
import { PHOTOS } from "@/content/photos";

export function generateStaticParams() {
  return [{ year: "2024" }, { year: "2023" }];
}

export async function generateMetadata({ params }: { params: Promise<{ year: string }> }) {
  const { year } = await params;
  return { title: `Édition ${year}` };
}

export default async function EditionPage({ params }: { params: Promise<{ year: string }> }) {
  const { year } = await params;
  if (!["2024", "2023"].includes(year)) notFound();
  const isUpcoming = year === String(EVENT.year);

  return (
    <>
      <PageHeader
        eyebrow={`Édition ${year}`}
        title={isUpcoming ? `${EVENT.edition}ᵉ édition · Contact Expo Africa ${year}` : `Recap édition ${year}`}
        description={
          isUpcoming
            ? `Une journée pour faire avancer la culture client en Afrique de l'Ouest, le ${EVENT.dateLabel.toLowerCase()} au ${EVENT.venue} à ${EVENT.city}.`
            : `Retour en images, vidéos et chiffres-clés sur l'édition ${year}.`
        }
        breadcrumb={[{ label: `Édition ${year}` }]}
        cta={
          isUpcoming
            ? [
                { label: "Réserver mon badge", href: "/visiter/badge" },
                { label: "Voir le programme", href: `/edition/${year}/programme` },
              ]
            : [{ label: "Voir les lauréats", href: `/trophees/${year}/laureats` }]
        }
      />

      <section className="container-page py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow">Programme</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-ink-900">
              {isUpcoming ? "Le déroulé de la journée" : `Programme ${year}`}
            </h2>
            <ul className="mt-8 space-y-3">
              {AGENDA_2024.slice(0, 6).map((it) => (
                <li key={it.title} className="flex gap-4 rounded-2xl border border-ink-100 bg-white p-4">
                  <span className="font-mono text-sm font-semibold text-brand-600">{it.start}</span>
                  <span className="text-sm text-ink-700">{it.title}</span>
                </li>
              ))}
            </ul>
            <Link href={`/edition/${year}/programme`} className="btn-outline mt-6">
              Programme complet
            </Link>
          </div>
          <aside className="lg:col-span-5">
            <Image
              src={PHOTOS.editionHero}
              alt="Salon Contact Expo Africa"
              width={800}
              height={900}
              sizes="(min-width:1024px) 40vw, 100vw"
              className="aspect-[4/5] w-full rounded-3xl object-cover shadow-soft"
            />
          </aside>
        </div>
      </section>

      <section className="bg-ink-50 py-16">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Speakers</p>
              <h2 className="mt-3 font-display text-3xl font-bold text-ink-900">Les voix de l&apos;édition</h2>
            </div>
            <Link href={`/edition/${year}/speakers`} className="btn-outline">
              Voir tous les speakers
            </Link>
          </div>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SPEAKERS.slice(0, 6).map((s) => (
              <li key={s.name} className="card">
                <p className="font-display text-lg font-bold text-ink-900">{s.name}</p>
                <p className="mt-1 text-sm text-ink-600">{s.role}{s.company ? ` · ${s.company}` : ""}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
