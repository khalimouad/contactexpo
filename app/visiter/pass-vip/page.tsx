import Link from "next/link";
import { PageHeader } from "@/components/page-header";

export const metadata = { title: "Pass VIP" };

export default function PassVipPage() {
  return (
    <>
      <PageHeader
        eyebrow="Pass VIP"
        title="Pass VIP — l'expérience premium du salon"
        description="Profitez d'un accueil dédié, de tous les repas et d'une attestation de formation à l'issue de la journée."
        breadcrumb={[{ label: "Visiter", href: "/visiter/badge" }, { label: "Pass VIP" }]}
      />
      <section className="container-page py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="rounded-3xl border border-ink-100 bg-white p-8 lg:col-span-7">
            <h2 className="font-display text-2xl font-bold text-ink-900">Inclus dans le Pass VIP</h2>
            <ul className="mt-6 space-y-3 text-sm text-ink-700">
              {[
                "Tout l'accès du badge participant",
                "Déjeuner d'accueil",
                "Pauses café premium",
                "Déjeuner servi à table",
                "Attestation de formation officielle",
                "Place réservée aux panels",
              ].map((it) => (
                <li key={it} className="flex gap-3">
                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{it}</span>
                </li>
              ))}
            </ul>
          </div>
          <aside className="lg:col-span-5">
            <div className="rounded-3xl bg-accent-grad p-8 text-white">
              <p className="text-xs font-semibold uppercase tracking-widest text-white/80">Tarif</p>
              <p className="mt-2 font-display text-5xl font-extrabold">75 000 <span className="text-2xl font-bold">FCFA</span></p>
              <p className="mt-4 text-white/90">Paiement le jour de l&apos;événement ou par Mobile Money.</p>
              <p className="mt-4 rounded-2xl bg-white/15 px-4 py-3 font-mono text-sm">+225 0151 2170 00</p>
              <Link href="/visiter/badge" className="btn mt-6 w-full bg-white text-accent-600 hover:bg-white/90">
                Réserver mon Pass VIP
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
