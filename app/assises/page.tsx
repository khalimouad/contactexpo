import Link from "next/link";
import Image from "next/image";
import { PageHeader } from "@/components/page-header";
import { PHOTOS } from "@/content/photos";

export const metadata = { title: "Assises de la relation client" };

const RESULTS = [
  "Formaliser les Assises comme initiative pérenne",
  "Créer un groupe de réflexion (association ivoirienne de la relation client)",
  "Adopter une charte de gouvernance",
  "Lancer un baromètre de satisfaction (audit, mystery shopper, enquête téléphonique)",
  "Promouvoir le secteur auprès des pouvoirs publics",
];

const TARGETS = [
  "Managers de centres de contact",
  "Directeurs de la communication",
  "Responsables marketing",
  "Responsables expérience client",
  "Chargés de relation client",
];

export default function AssisesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Assises"
        title="Les Assises de la relation client en Côte d'Ivoire"
        description="Une journée de réflexion collective pour faire avancer la profession et installer un cadre durable de gouvernance."
        breadcrumb={[{ label: "Assises" }]}
        cta={[{ label: "Réserver mon badge", href: "/visiter/badge" }]}
      />

      <section className="container-page py-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <p className="eyebrow">Contexte</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-ink-900">Pourquoi les Assises ?</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-600">
              92 % des Ivoiriens se déclarent insatisfaits de la qualité des services clients, publics comme privés. Les
              Assises rassemblent les professionnels pour transformer ce diagnostic en plan d&apos;action collectif.
            </p>

            <h3 className="mt-10 font-display text-xl font-bold text-ink-900">Public cible</h3>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {TARGETS.map((t) => (
                <li key={t} className="flex gap-2 text-sm text-ink-700">
                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                  {t}
                </li>
              ))}
            </ul>

            <h3 className="mt-10 font-display text-xl font-bold text-ink-900">Résultats attendus</h3>
            <ul className="mt-4 space-y-2">
              {RESULTS.map((r) => (
                <li key={r} className="rounded-2xl border border-ink-100 bg-white p-4 text-sm text-ink-700">
                  {r}
                </li>
              ))}
            </ul>
          </div>
          <aside className="lg:col-span-5 lg:sticky lg:top-28">
            <Image
              src={PHOTOS.assises}
              alt="Assises de la relation client — Contact Expo Africa"
              width={900}
              height={1100}
              sizes="(min-width:1024px) 40vw, 100vw"
              className="aspect-[4/5] w-full rounded-3xl object-cover shadow-soft"
            />
            <div className="mt-6 rounded-3xl bg-ink-900 p-6 text-white">
              <p className="eyebrow-light">Date & lieu</p>
              <p className="mt-2 font-display text-xl font-bold">Vendredi 8 novembre 2024</p>
              <p className="mt-1 text-white/70">Radisson Blu, Abidjan · 8h00 – 18h00</p>
              <Link href="/visiter/badge" className="btn-primary mt-5 w-full">Réserver mon badge</Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
