import Link from "next/link";
import Image from "next/image";
import { PageHeader } from "@/components/page-header";
import { ARTICLES } from "@/content/articles";

export const metadata = { title: "Articles" };

export default function ArticlesPage() {
  const [featured, ...rest] = ARTICLES;
  return (
    <>
      <PageHeader
        eyebrow="Le journal"
        title="Toute l'actualité de la relation client en Afrique"
        description="Tendances, études, retours d'expérience et coulisses du salon Contact Expo Africa."
        breadcrumb={[{ label: "Articles" }]}
      />

      <section className="container-page py-16">
        <Link href={`/articles/${featured.slug}`} className="group grid gap-8 overflow-hidden rounded-3xl border border-ink-100 bg-white shadow-soft lg:grid-cols-2">
          <div className="overflow-hidden">
            <Image
              src={featured.cover}
              alt={featured.title}
              width={1200}
              height={800}
              className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105 lg:aspect-auto lg:h-full"
            />
          </div>
          <div className="flex flex-col justify-center p-8 lg:p-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-accent-500">{featured.category}</p>
            <h2 className="mt-3 font-display text-2xl font-bold text-ink-900 sm:text-3xl">
              {featured.title}
            </h2>
            <p className="mt-4 text-ink-600">{featured.excerpt}</p>
            <p className="mt-6 text-sm text-ink-500">
              {new Date(featured.date).toLocaleDateString("fr-FR", { day: "2-digit", month: "long", year: "numeric" })}
            </p>
          </div>
        </Link>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((a) => (
            <article key={a.slug} className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-soft">
              <Link href={`/articles/${a.slug}`} className="overflow-hidden">
                <Image
                  src={a.cover}
                  alt={a.title}
                  width={800}
                  height={500}
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </Link>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-accent-500">{a.category}</p>
                <h3 className="mt-2 font-display text-lg font-bold leading-snug text-ink-900">
                  <Link href={`/articles/${a.slug}`} className="hover:text-brand-600">{a.title}</Link>
                </h3>
                <p className="mt-3 line-clamp-2 text-sm text-ink-600">{a.excerpt}</p>
                <p className="mt-6 text-xs text-ink-500">
                  {new Date(a.date).toLocaleDateString("fr-FR", { day: "2-digit", month: "long", year: "numeric" })}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
