import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { PHOTOS } from "@/content/photos";

export function generateStaticParams() {
  return [{ year: "2023" }, { year: "2022" }, { year: "2019" }];
}

export async function generateMetadata({ params }: { params: Promise<{ year: string }> }) {
  const { year } = await params;
  return { title: `Recap édition ${year}` };
}

export default async function RecapPage({ params }: { params: Promise<{ year: string }> }) {
  const { year } = await params;
  if (!["2023", "2022", "2019"].includes(year)) notFound();
  const gallery = year === "2019" ? PHOTOS.recap2019 : PHOTOS.recap;
  return (
    <>
      <PageHeader
        eyebrow={`Recap · ${year}`}
        title={`Édition ${year} en images`}
        description="Une journée mémorable au Radisson Blu Abidjan : trophées, débats et networking."
        breadcrumb={[{ label: `Édition ${year}`, href: `/edition/${year}` }, { label: "Recap" }]}
        cta={[{ label: "Voir les lauréats 2023", href: `/trophees/${year}/laureats` }]}
      />
      <section className="container-page py-16">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((src, i) => (
            <Image
              key={src}
              src={src}
              alt={`Édition ${year} — photo ${i + 1}`}
              width={900}
              height={600}
              sizes="(min-width:1024px) 33vw, 50vw"
              className="aspect-[3/2] w-full rounded-2xl object-cover shadow-soft"
            />
          ))}
        </div>
        <p className="mt-6 text-xs text-ink-500">Crédit photo : abidjan.net (couverture presse de la cérémonie d&apos;ouverture).</p>
        <div className="mt-12 rounded-3xl bg-hero-grad p-10 text-white">
          <p className="eyebrow-light">Édition suivante</p>
          <h2 className="mt-3 font-display text-3xl font-bold">Rendez-vous pour la 9ᵉ édition</h2>
          <p className="mt-3 max-w-xl text-white/80">Le programme s&apos;annonce encore plus dense. Réservez votre badge dès aujourd&apos;hui.</p>
          <Link href="/visiter/badge" className="btn-primary mt-6">Mon badge gratuit</Link>
        </div>
      </section>
    </>
  );
}
