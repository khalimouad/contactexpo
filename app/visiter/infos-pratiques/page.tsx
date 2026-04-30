import { PageHeader } from "@/components/page-header";
import { EVENT } from "@/content/event";

export const metadata = { title: "Infos pratiques" };

export default function InfosPage() {
  return (
    <>
      <PageHeader
        eyebrow="Infos pratiques"
        title="Tout pour préparer votre venue à Abidjan"
        description="Lieu, accès, hôtels recommandés et conseils sur place."
        breadcrumb={[{ label: "Visiter", href: "/visiter/badge" }, { label: "Infos pratiques" }]}
      />
      <section className="container-page py-16">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[
            { t: "Lieu", v: `${EVENT.venue}, ${EVENT.city}, ${EVENT.country}`, sub: "Salle plénière + espace exposants + espace networking." },
            { t: "Date", v: EVENT.dateLabel, sub: "Une journée intense, de 8h00 à 17h30." },
            { t: "Aéroport", v: "Aéroport Félix-Houphouët-Boigny", sub: "30 minutes en taxi du Plateau ou de la Riviera." },
            { t: "Hôtels recommandés", v: "Radisson Blu, Sofitel Ivoire, Pullman", sub: "Tarifs négociés sur demande." },
            { t: "Restauration", v: "Inclus pour les Pass VIP", sub: "Déjeuner servi sur place, pauses café premium." },
            { t: "Wifi", v: "Gratuit", sub: "Réseau dédié haut débit dans toutes les salles." },
          ].map((it) => (
            <article key={it.t} className="card">
              <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">{it.t}</p>
              <p className="mt-2 font-display text-lg font-bold text-ink-900">{it.v}</p>
              <p className="mt-2 text-sm text-ink-600">{it.sub}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
