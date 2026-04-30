import { PageHeader } from "@/components/page-header";
import { LAUREATS_2023 } from "@/content/laureats";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return [{ year: "2023" }];
}

export async function generateMetadata({ params }: { params: Promise<{ year: string }> }) {
  const { year } = await params;
  return { title: `Lauréats des Trophées Élites ${year}` };
}

export default async function LaureatsPage({ params }: { params: Promise<{ year: string }> }) {
  const { year } = await params;
  if (year !== "2023") notFound();
  const list = LAUREATS_2023;
  const standard = list.filter((l) => !l.special);
  const special = list.filter((l) => l.special);

  return (
    <>
      <PageHeader
        eyebrow={`Édition ${year}`}
        title={`Lauréats des Trophées Élites ${year}`}
        description={`Découvrez les ${list.length} marques et institutions distinguées lors de la cérémonie ${year} à Abidjan.`}
        breadcrumb={[{ label: "Trophées", href: "/trophees" }, { label: `Lauréats ${year}` }]}
      />

      <section className="container-page py-16">
        <h2 className="font-display text-2xl font-bold text-ink-900">Catégories sectorielles</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {standard.map((l) => (
            <li key={l.category} className="card">
              <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">{l.category}</p>
              <p className="mt-2 font-display text-lg font-bold text-ink-900">{l.winner}</p>
            </li>
          ))}
        </ul>

        <h2 className="mt-16 font-display text-2xl font-bold text-ink-900">Prix spéciaux</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {special.map((l) => (
            <li
              key={l.category}
              className="rounded-2xl border border-accent-200 bg-gradient-to-br from-accent-50 to-white p-6 shadow-soft"
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-accent-600">{l.category}</p>
              <p className="mt-2 font-display text-lg font-bold text-ink-900">{l.winner}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
