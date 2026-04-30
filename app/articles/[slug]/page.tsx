import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { ARTICLES } from "@/content/articles";

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = ARTICLES.find((x) => x.slug === slug);
  if (!a) return {};
  return { title: a.title, description: a.excerpt };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();
  const related = ARTICLES.filter((a) => a.slug !== slug).slice(0, 3);

  return (
    <>
      <PageHeader
        eyebrow={article.category}
        title={article.title}
        description={article.excerpt}
        breadcrumb={[{ label: "Articles", href: "/articles" }, { label: article.category }]}
      />

      <article className="container-page py-16">
        <div className="mx-auto max-w-3xl">
          <Image
            src={article.cover}
            alt={article.title}
            width={1400}
            height={900}
            className="aspect-[16/10] w-full rounded-3xl object-cover shadow-soft"
          />
          <p className="mt-6 text-sm text-ink-500">
            Publié le{" "}
            {new Date(article.date).toLocaleDateString("fr-FR", { day: "2-digit", month: "long", year: "numeric" })}
          </p>

          <div className="prose prose-lg mt-10 max-w-none">
            <p className="text-lg leading-relaxed text-ink-700">{article.excerpt}</p>
            <p className="mt-6 text-ink-700">
              Cet article fait partie de la couverture éditoriale de Contact Expo Africa, le plus grand salon de la
              relation client en Côte d&apos;Ivoire. Les sujets abordés vont de l&apos;expérience client à la
              digitalisation, en passant par les enjeux RH et la culture client.
            </p>
            <h2 className="mt-10 font-display text-2xl font-bold text-ink-900">Les enseignements clés</h2>
            <ul className="mt-4 space-y-2 text-ink-700">
              <li>Une volonté forte des marques d&apos;investir la relation client comme axe stratégique.</li>
              <li>Un fossé persistant entre attentes des clients et qualité perçue.</li>
              <li>L&apos;émergence de l&apos;IA conversationnelle comme levier de productivité.</li>
              <li>La symétrie des attentions : prendre soin des collaborateurs pour mieux servir les clients.</li>
            </ul>
            <h2 className="mt-10 font-display text-2xl font-bold text-ink-900">Et la suite ?</h2>
            <p className="mt-4 text-ink-700">
              Rendez-vous lors du prochain Contact Expo Africa pour approfondir ces réflexions avec les acteurs majeurs
              du secteur. Le salon réunit chaque année plus de 1 500 décideurs autour de panels, keynotes et trophées.
            </p>
          </div>

          <div className="mt-12 flex gap-3">
            <Link href="/articles" className="btn-outline">
              ← Tous les articles
            </Link>
            <Link href="/visiter/badge" className="btn-primary">
              Réserver mon badge
            </Link>
          </div>
        </div>
      </article>

      <section className="bg-ink-50 py-16">
        <div className="container-page">
          <h2 className="font-display text-2xl font-bold text-ink-900">À lire aussi</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {related.map((a) => (
              <Link key={a.slug} href={`/articles/${a.slug}`} className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-soft">
                <Image
                  src={a.cover}
                  alt={a.title}
                  width={600}
                  height={400}
                  className="aspect-[3/2] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-widest text-accent-500">{a.category}</p>
                  <p className="mt-2 font-display text-base font-bold text-ink-900 group-hover:text-brand-600">{a.title}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
