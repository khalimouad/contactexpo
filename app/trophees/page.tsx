import Link from "next/link";
import Image from "next/image";
import { PageHeader } from "@/components/page-header";
import { LAUREATS_2023 } from "@/content/laureats";
import { PHOTOS } from "@/content/photos";

export const metadata = { title: "Trophées Élites de la relation client" };

export default function TropheesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Trophées Élites"
        title="Trophées Élites de la relation client en Côte d'Ivoire"
        description="Cette célébration de l'excellence se tient lors de la cérémonie d'ouverture de Contact Expo Africa. Plus de 3 500 entreprises sélectionnées, 650 nominées, 40+ primées."
        breadcrumb={[{ label: "Trophées" }]}
        cta={[
          { label: "Voir les lauréats 2023", href: "/trophees/2023/laureats" },
          { label: "Candidater", href: "/trophees/candidater" },
        ]}
      />

      <section className="container-page py-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <Image
              src={PHOTOS.trophyCeremony}
              alt="Remise des Trophées Élites — Contact Expo Africa 2022"
              width={1000}
              height={750}
              sizes="(min-width:1024px) 50vw, 100vw"
              className="aspect-[4/3] w-full rounded-3xl object-cover shadow-soft"
            />
          </div>
          <div className="lg:col-span-6">
            <p className="eyebrow">Pourquoi ces trophées ?</p>
            <h2 className="mt-4 font-display text-3xl font-bold text-ink-900">
              Récompenser celles qui placent le client au cœur
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-600">
              Qualivoire Conseil organise chaque année, en marge du salon Contact Expo Africa, les Trophées Élites de la
              relation client. Ces distinctions sont attribuées à des entreprises et personnalités qui font de la
              relation et la culture client un axe central de leurs activités.
            </p>
            <dl className="mt-8 grid grid-cols-3 gap-4">
              {[
                { v: "3 500", l: "sélectionnées" },
                { v: "650", l: "nominées" },
                { v: "40+", l: "primées" },
              ].map((s) => (
                <div key={s.l} className="rounded-2xl border border-ink-100 bg-white p-4 text-center">
                  <dt className="font-display text-2xl font-bold text-brand-600">{s.v}</dt>
                  <dd className="mt-1 text-xs uppercase tracking-widest text-ink-500">{s.l}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="bg-ink-50 py-16">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Catégories</p>
              <h2 className="mt-3 font-display text-3xl font-bold text-ink-900">
                Plus de 25 catégories sectorielles & spéciales
              </h2>
            </div>
            <Link href="/trophees/2023/laureats" className="btn-outline">
              Voir tous les lauréats 2023
            </Link>
          </div>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {LAUREATS_2023.map((l) => (
              <li key={l.category} className={`rounded-2xl border p-4 ${l.special ? "border-accent-200 bg-accent-50" : "border-ink-100 bg-white"}`}>
                <p className={`text-xs font-semibold uppercase tracking-widest ${l.special ? "text-accent-600" : "text-brand-600"}`}>
                  {l.special ? "Prix spécial" : "Catégorie"}
                </p>
                <p className="mt-1 font-semibold text-ink-900">{l.category}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
