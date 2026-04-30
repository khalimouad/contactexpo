import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";

export function generateStaticParams() {
  return [{ year: "2023" }];
}

export async function generateMetadata({ params }: { params: Promise<{ year: string }> }) {
  const { year } = await params;
  return { title: `Recap édition ${year}` };
}

const PHOTOS = [
  "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1591115765373-5207764f72e7?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1559223607-a43c990c692c?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=80",
];

export default async function RecapPage({ params }: { params: Promise<{ year: string }> }) {
  const { year } = await params;
  if (year !== "2023") notFound();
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
          {PHOTOS.map((src, i) => (
            <Image
              key={src}
              src={src}
              alt={`Édition ${year} — photo ${i + 1}`}
              width={900}
              height={600}
              className="aspect-[3/2] w-full rounded-2xl object-cover shadow-soft"
            />
          ))}
        </div>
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
