import Link from "next/link";
import { PageHeader } from "@/components/page-header";

export const metadata = { title: "Carrière" };

const POSITIONS = [
  { title: "Téléconseiller·e bilingue (FR/EN)", location: "Abidjan", type: "CDI" },
  { title: "Superviseur·e centre d'appel", location: "Abidjan", type: "CDI" },
  { title: "Chef·fe de projet relation client", location: "Abidjan / Casablanca", type: "CDI" },
  { title: "Formateur·rice expérience client", location: "Abidjan", type: "Freelance" },
];

export default function CarrierePage() {
  return (
    <>
      <PageHeader
        eyebrow="Carrière"
        title="Rejoignez l'écosystème Qualivoire Conseil"
        description="Nous recrutons en continu pour nos missions de conseil et nos opérations de relation client en Côte d'Ivoire et au Maroc."
        breadcrumb={[{ label: "Carrière" }]}
      />
      <section className="container-page py-16">
        <ul className="space-y-4">
          {POSITIONS.map((p) => (
            <li key={p.title} className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-ink-100 bg-white p-6 shadow-soft">
              <div>
                <h2 className="font-display text-lg font-bold text-ink-900">{p.title}</h2>
                <p className="mt-1 text-sm text-ink-600">{p.location} · {p.type}</p>
              </div>
              <Link href="/contact" className="btn-secondary">
                Postuler
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-12 rounded-3xl bg-ink-50 p-8 text-center">
          <p className="text-ink-600">Vous ne trouvez pas le poste idéal ?</p>
          <Link href="/contact" className="btn-outline mt-4">
            Envoyer une candidature spontanée
          </Link>
        </div>
      </section>
    </>
  );
}
