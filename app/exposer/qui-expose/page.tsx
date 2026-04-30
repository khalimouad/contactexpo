import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { EXHIBITORS } from "@/content/sectors";

export const metadata = { title: "Qui expose ?" };

export default function QuiExposePage() {
  return (
    <>
      <PageHeader
        eyebrow="Exposer"
        title="Qui expose à Contact Expo Africa ?"
        description="Six grandes catégories d'exposants se côtoient sur le salon, des opérateurs télécom aux centres d'appels en passant par les éditeurs de logiciels."
        breadcrumb={[{ label: "Exposer" }, { label: "Qui expose" }]}
        cta={[
          { label: "Voir les secteurs", href: "/exposer/secteurs" },
          { label: "Réserver un stand", href: "/contact" },
        ]}
      />
      <section className="container-page py-16">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {EXHIBITORS.map((e) => (
            <article key={e.name} className="card group">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-600">
                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 9l9-6 9 6M5 10v9a1 1 0 001 1h12a1 1 0 001-1v-9" />
                </svg>
              </div>
              <h2 className="mt-5 font-display text-lg font-bold text-ink-900">{e.name}</h2>
              <p className="mt-2 text-sm text-ink-600">{e.desc}</p>
              <Link href="/exposer/secteurs" className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-brand-600 group-hover:underline">
                Détail des secteurs
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
