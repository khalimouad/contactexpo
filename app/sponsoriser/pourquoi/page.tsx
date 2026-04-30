import Link from "next/link";
import Image from "next/image";
import { PageHeader } from "@/components/page-header";
import { WHY_SPONSOR } from "@/content/sponsoring";
import { PHOTOS } from "@/content/photos";

export const metadata = { title: "Pourquoi sponsoriser Contact Expo Africa" };

export default function PourquoiSponsoriserPage() {
  return (
    <>
      <PageHeader
        eyebrow="Sponsoriser"
        title="Pourquoi sponsoriser Contact Expo Africa ?"
        description="Six raisons concrètes de prendre part au plus grand salon de la relation client en Afrique de l'Ouest."
        breadcrumb={[{ label: "Sponsoriser" }, { label: "Pourquoi" }]}
        cta={[
          { label: "Voir les formules", href: "/sponsoriser/formules" },
          { label: "Demander un devis", href: "/contact" },
        ]}
      />

      <section className="container-page py-16">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {WHY_SPONSOR.map((b, i) => (
            <article key={b.title} className="card">
              <p className="font-display text-4xl font-bold text-accent-500">{String(i + 1).padStart(2, "0")}</p>
              <h2 className="mt-4 font-display text-lg font-bold text-ink-900">{b.title}</h2>
              <p className="mt-2 text-sm text-ink-600">{b.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-ink-50 py-16">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <Image
              src={PHOTOS.sponsor}
              alt="Public Contact Expo Africa 2022"
              width={900}
              height={700}
              sizes="(min-width:1024px) 40vw, 100vw"
              className="aspect-[4/3] w-full rounded-3xl object-cover shadow-soft"
            />
          </div>
          <div className="lg:col-span-7">
            <p className="eyebrow">Audience</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-ink-900">Une audience hautement qualifiée</h2>
            <p className="mt-4 text-lg text-ink-600">
              Le salon réunit dirigeants, directeurs marketing & expérience client, responsables digital, opérateurs
              télécoms, banques & assurances et institutions publiques. Une concentration de pouvoir d&apos;achat et de
              décision rare sur le continent.
            </p>
            <Link href="/sponsoriser/formules" className="btn-secondary mt-8">
              Découvrir les formules
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
