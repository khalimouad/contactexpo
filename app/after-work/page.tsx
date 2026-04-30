import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { PHOTOS } from "@/content/photos";

export const metadata = { title: "After Work de la relation client" };

const SPEAKERS = [
  { name: "Gildas N'Zouba", role: "DGA SUNU Assurances Vie CI" },
  { name: "Aniela Vé Kouakou", role: "Founding Partner & CEO, Agiloya Afrique" },
  { name: "Nicolas Decrock", role: "DG, Webhelp CI" },
];

export default function AfterWorkPage() {
  return (
    <>
      <PageHeader
        eyebrow="After Work"
        title="After Work de la relation client à Abidjan"
        description="Comment instaurer une véritable culture client au sein de son organisation ? Une conférence, du networking et un cocktail."
        breadcrumb={[{ label: "After Work" }]}
        cta={[{ label: "Recevoir les invitations", href: "/contact" }]}
      />

      <section className="container-page py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Image
              src={PHOTOS.afterWork}
              alt="After Work de la relation client à Abidjan"
              width={1200}
              height={800}
              sizes="(min-width:1024px) 60vw, 100vw"
              className="aspect-[3/2] w-full rounded-3xl object-cover shadow-soft"
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-ink-100 bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-accent-500">Stat clé</p>
                <p className="mt-2 font-display text-3xl font-bold text-ink-900">92 %</p>
                <p className="text-sm text-ink-600">des clients ivoiriens insatisfaits du service</p>
              </div>
              <div className="rounded-2xl border border-ink-100 bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-accent-500">Stat clé</p>
                <p className="mt-2 font-display text-3xl font-bold text-ink-900">78 %</p>
                <p className="text-sm text-ink-600">des salariés partiellement satisfaits du processus de gestion</p>
              </div>
            </div>
          </div>
          <aside className="lg:col-span-5">
            <div className="rounded-3xl bg-hero-grad p-8 text-white">
              <p className="eyebrow-light">Format</p>
              <p className="mt-3 font-display text-2xl font-bold">Conférence + networking + cocktail</p>
              <ul className="mt-4 space-y-2 text-sm text-white/80">
                <li>20 février · Novotel Plateau, Abidjan</li>
                <li>~150 invités, sur invitation</li>
                <li>Après-midi décontracté, ambiance afterwork</li>
              </ul>
              <Link href="/contact" className="btn-primary mt-6 w-full">Demander une invitation</Link>
            </div>
            <h3 className="mt-10 font-display text-xl font-bold text-ink-900">Speakers</h3>
            <ul className="mt-4 space-y-3">
              {SPEAKERS.map((s) => (
                <li key={s.name} className="card">
                  <p className="font-semibold text-ink-900">{s.name}</p>
                  <p className="text-sm text-ink-600">{s.role}</p>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}
