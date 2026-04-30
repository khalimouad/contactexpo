import { PageHeader } from "@/components/page-header";
import { SECTORS } from "@/content/sectors";

export const metadata = { title: "Secteurs d'activités concernés" };

const ICONS: Record<string, string> = {
  headset: "M12 3a9 9 0 00-9 9v5a3 3 0 003 3h2v-7H5v-1a7 7 0 0114 0v1h-3v7h2a3 3 0 003-3v-5a9 9 0 00-9-9z",
  bank: "M3 10l9-6 9 6v2H3v-2zm2 3h2v6H5v-6zm4 0h2v6H9v-6zm4 0h2v6h-2v-6zm4 0h2v6h-2v-6zM3 20h18v2H3v-2z",
  chip: "M9 2v2H7a3 3 0 00-3 3v2H2v2h2v2H2v2h2v2a3 3 0 003 3h2v2h2v-2h2v2h2v-2h2a3 3 0 003-3v-2h2v-2h-2v-2h2V9h-2V7a3 3 0 00-3-3h-2V2h-2v2h-2V2H9zm0 5h6v10H9V7z",
  users: "M9 11a4 4 0 100-8 4 4 0 000 8zm6 0a3 3 0 100-6 3 3 0 000 6zm-6 2c-3.3 0-6 1.6-6 4v2h12v-2c0-2.4-2.7-4-6-4zm6.3 0c-.5 0-1 .1-1.5.2.7.8 1.2 1.7 1.2 2.8v2H21v-2c0-1.7-2-3-4.7-3z",
  truck: "M3 6h11v9H3V6zm12 3h3l3 3v3h-2a2 2 0 11-4 0h-2a2 2 0 11-4 0H6a2 2 0 11-4 0v-1h13V9z",
  antenna: "M12 4a8 8 0 00-5.7 13.7l1.4-1.4A6 6 0 1118 12h2a8 8 0 00-8-8zm0 4a4 4 0 00-2.8 6.8l1.4-1.4A2 2 0 1114 12h2a4 4 0 00-4-4zm-1 7l-3 7h2l.4-1h3.2l.4 1h2l-3-7h-2zm1 2.5l.6 1.5h-1.2l.6-1.5z",
  concierge: "M12 4a6 6 0 016 6v1a3 3 0 013 3v3H3v-3a3 3 0 013-3v-1a6 6 0 016-6zm-9 13h18v3H3v-3z",
};

export default function SecteursPage() {
  return (
    <>
      <PageHeader
        eyebrow="Exposer"
        title="Les secteurs d'activités concernés"
        description="Sept grandes filières structurent l'offre du salon, des téléservices à la logistique en passant par la finance et l'IT."
        breadcrumb={[{ label: "Exposer", href: "/exposer/qui-expose" }, { label: "Secteurs" }]}
      />

      <section className="container-page py-16">
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {SECTORS.map((s) => (
            <article key={s.name} className="card">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-accent-50 text-accent-600">
                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d={ICONS[s.icon]} />
                </svg>
              </div>
              <h2 className="mt-5 font-display text-xl font-bold text-ink-900">{s.name}</h2>
              <ul className="mt-4 space-y-2 text-sm text-ink-600">
                {s.items.map((it) => (
                  <li key={it} className="flex gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand-500" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
