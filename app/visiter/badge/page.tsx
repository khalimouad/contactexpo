import { PageHeader } from "@/components/page-header";
import { BadgeForm } from "@/components/badge-form";

export const metadata = { title: "Badge participant" };

export default function BadgePage() {
  return (
    <>
      <PageHeader
        eyebrow="Visiter"
        title="Réservez votre badge participant"
        description="L'accès au salon est gratuit sur inscription préalable. Recevez votre badge par e-mail et présentez-vous directement à l'accueil."
        breadcrumb={[{ label: "Visiter" }, { label: "Badge participant" }]}
      />
      <section className="container-page py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <BadgeForm />
          </div>
          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl bg-hero-grad p-8 text-white">
              <p className="eyebrow-light">Inclus avec le badge</p>
              <ul className="mt-6 space-y-3 text-sm">
                {[
                  "Accès au salon et à l'espace exposants",
                  "Cérémonie d'ouverture & remise des Trophées",
                  "Tous les panels et keynotes",
                  "Pause café",
                  "Cocktail networking de clôture",
                ].map((it) => (
                  <li key={it} className="flex gap-2">
                    <svg className="mt-0.5 h-4 w-4 shrink-0 text-accent-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-accent-200 bg-accent-50 p-8">
              <p className="eyebrow text-accent-600">Pass VIP — 75 000 FCFA</p>
              <p className="mt-3 text-sm text-ink-700">
                Inclut déjeuner d&apos;accueil, pauses café, déjeuner et attestation de formation. Paiement le jour J ou
                par Mobile Money au <span className="font-semibold">+225 0151 2170 00</span>.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
