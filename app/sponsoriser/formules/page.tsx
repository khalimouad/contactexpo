import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { TIERS } from "@/content/sponsoring";

export const metadata = { title: "Formules de sponsoring" };

const SECTIONS: { key: "before" | "during" | "after"; label: string }[] = [
  { key: "before", label: "Avant le salon" },
  { key: "during", label: "Pendant le salon" },
  { key: "after", label: "Après le salon" },
];

export default function FormulesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Formules"
        title="Trois packs de sponsoring pour vos objectifs"
        description="Du déploiement de marque maximum au ciblage qualifié, choisissez la formule qui correspond à votre stratégie."
        breadcrumb={[{ label: "Sponsoriser", href: "/sponsoriser/pourquoi" }, { label: "Formules" }]}
      />

      <section className="container-page py-16">
        <div className="grid gap-8 lg:grid-cols-3">
          {TIERS.map((tier) => (
            <article
              key={tier.name}
              className={`relative flex flex-col overflow-hidden rounded-3xl border p-8 ${
                tier.highlight
                  ? "border-brand-500 bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-2xl"
                  : "border-ink-100 bg-white shadow-soft"
              }`}
            >
              {tier.highlight && (
                <span className="absolute right-6 top-6 rounded-full bg-accent-500 px-3 py-1 text-xs font-bold uppercase tracking-widest text-white">
                  Le plus complet
                </span>
              )}
              <h2 className={`font-display text-3xl font-bold ${tier.highlight ? "text-white" : "text-ink-900"}`}>{tier.name}</h2>
              <p className={`mt-1 ${tier.highlight ? "text-white/80" : "text-ink-600"}`}>{tier.tagline}</p>

              <div className="mt-8 space-y-6">
                {SECTIONS.map((s) => (
                  <div key={s.key}>
                    <p className={`text-xs font-semibold uppercase tracking-widest ${tier.highlight ? "text-accent-300" : "text-accent-500"}`}>
                      {s.label}
                    </p>
                    <ul className={`mt-3 space-y-2 text-sm ${tier.highlight ? "text-white/90" : "text-ink-700"}`}>
                      {tier[s.key].map((item) => (
                        <li key={item} className="flex gap-2">
                          <svg className={`mt-0.5 h-4 w-4 shrink-0 ${tier.highlight ? "text-accent-300" : "text-brand-500"}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <path d="M5 13l4 4L19 7" />
                          </svg>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <Link
                href="/contact"
                className={`btn mt-8 w-full ${tier.highlight ? "bg-accent-500 text-white hover:bg-accent-600" : "bg-brand-500 text-white hover:bg-brand-600"}`}
              >
                Demander un devis
              </Link>
            </article>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-ink-500">
          Tarifs sur demande · Contact :{" "}
          <a href="mailto:qualivoire@qualivoire.com" className="text-brand-600 underline-offset-4 hover:underline">
            qualivoire@qualivoire.com
          </a>{" "}
          · +212 603 614 437
        </p>
      </section>
    </>
  );
}
