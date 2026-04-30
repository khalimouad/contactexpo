import Link from "next/link";
import { PageHeader } from "@/components/page-header";

export const metadata = { title: "Candidater aux Trophées Élites" };

const STEPS = [
  { n: 1, title: "Préqualification", text: "Votre entreprise figure parmi les 3 500 sélectionnées sur la base de critères sectoriels." },
  { n: 2, title: "Dossier", text: "Vous remplissez le dossier de candidature détaillant votre stratégie et vos résultats client." },
  { n: 3, title: "Audit terrain", text: "Une enquête mystery shopper et téléphonique évalue la qualité réelle de votre relation client." },
  { n: 4, title: "Délibération", text: "Le jury composé d'experts indépendants délibère et établit la liste des 650 nominés." },
  { n: 5, title: "Cérémonie", text: "Les 40+ lauréats sont révélés lors de la cérémonie d'ouverture du salon." },
];

export default function CandidaterPage() {
  return (
    <>
      <PageHeader
        eyebrow="Candidater"
        title="Candidatez aux Trophées Élites de la relation client"
        description="Un processus exigeant en cinq étapes, encadré par un jury indépendant et une enquête terrain rigoureuse."
        breadcrumb={[{ label: "Trophées", href: "/trophees" }, { label: "Candidater" }]}
      />

      <section className="container-page py-16">
        <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
          {STEPS.map((s) => (
            <li key={s.n} className="card relative">
              <span className="absolute -top-4 left-6 grid h-9 w-9 place-items-center rounded-full bg-accent-500 font-display text-sm font-bold text-white">
                {s.n}
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-ink-900">{s.title}</h3>
              <p className="mt-2 text-sm text-ink-600">{s.text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-16 rounded-3xl bg-hero-grad p-10 text-white">
          <h2 className="font-display text-2xl font-bold">Vous voulez recevoir le dossier de candidature ?</h2>
          <p className="mt-3 max-w-xl text-white/80">
            Contactez Qualivoire Conseil pour recevoir le dossier complet et le calendrier détaillé.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/contact" className="btn-primary">
              Demander le dossier
            </Link>
            <a href="mailto:qualivoire@qualivoire.com" className="btn-ghost-light">
              qualivoire@qualivoire.com
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
