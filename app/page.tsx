import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/hero";
import { SectionHeading } from "@/components/section-heading";
import { Marquee } from "@/components/marquee";
import { ARTICLES } from "@/content/articles";
import { LAUREATS_2023 } from "@/content/laureats";
import { SPEAKERS } from "@/content/agenda";
import { SPONSORS, PARTNERS, TESTIMONIALS } from "@/content/sponsors";
import { EVENT } from "@/content/event";

const PILLAR_ICONS: Record<string, string> = {
  trophees:
    "M7 4h10v3a5 5 0 01-10 0V4zM5 6h2v1a7 7 0 0014 0V6h2v3a9 9 0 01-7 8.7V20h3v2H8v-2h3v-2.3A9 9 0 014 9V6h1zM12 13a3 3 0 100-6 3 3 0 000 6z",
  assises:
    "M3 5h18v2H3V5zm0 4h18v2H3V9zm0 4h18v2H3v-2zm0 4h12v2H3v-2z",
  afterwork:
    "M5 21h14v-2H5v2zm7-4a7 7 0 007-7V3H5v7a7 7 0 007 7zM7 5h10v5a5 5 0 01-10 0V5z",
  tendances:
    "M3 17l6-6 4 4 8-8v6h2V4h-9v2h6l-7 7-4-4-8 8z",
};

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Trust strip */}
      <section className="border-y border-ink-100 bg-ink-50 py-10">
        <div className="container-page">
          <Marquee items={[...SPONSORS, ...PARTNERS]} label="Ils nous font confiance" />
        </div>
      </section>

      {/* À propos */}
      <section className="container-page py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <div className="relative">
              <Image
                src="https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=80"
                alt="Salon Contact Expo"
                width={900}
                height={700}
                className="aspect-[4/3] w-full rounded-3xl object-cover shadow-soft"
              />
              <div className="absolute -bottom-6 -right-6 hidden rounded-2xl border border-ink-100 bg-white p-5 shadow-soft md:block">
                <p className="font-display text-3xl font-bold text-brand-600">2015</p>
                <p className="text-xs uppercase tracking-wider text-ink-500">Première édition</p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="À propos"
              title="Le plus grand salon dédié à la relation client en Côte d'Ivoire"
              description="Créé en 2015 par Qualivoire Conseil, Contact Expo Africa réunit chaque année à Abidjan les acteurs publics et privés autour de la culture client, de la digitalisation et de l'externalisation des services. Le salon est organisé conjointement avec les Assises de la relation client et la cérémonie des Trophées Élites."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                { k: "3 500", v: "entreprises sélectionnées en 2023" },
                { k: "650", v: "nominations" },
                { k: "40+", v: "marques primées" },
                { k: "92 %", v: "des Ivoiriens souhaitent un meilleur service client" },
              ].map((s) => (
                <div key={s.v} className="rounded-2xl border border-ink-100 bg-white p-5">
                  <p className="font-display text-2xl font-bold text-ink-900">{s.k}</p>
                  <p className="mt-1 text-sm text-ink-600">{s.v}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/edition/2024" className="btn-secondary">
                Découvrir l&apos;édition {EVENT.year}
              </Link>
              <Link href="/sponsoriser/pourquoi" className="btn-outline">
                Sponsoriser le salon
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="bg-ink-50 py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="Les 4 piliers"
            title="Une semaine, quatre rendez-vous majeurs"
            description="Contact Expo Africa structure son programme autour de quatre formats complémentaires : compétition, réflexion, échange et restitution."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {[
              {
                title: "Trophées Élites",
                href: "/trophees",
                desc: "Récompenser les marques qui placent la relation client au cœur de leur stratégie.",
                icon: "trophees",
                tag: "Cérémonie",
              },
              {
                title: "Assises de la relation client",
                href: "/assises",
                desc: "Une journée de panels et de keynotes pour faire avancer la profession.",
                icon: "assises",
                tag: "Conférence",
              },
              {
                title: "After Work",
                href: "/after-work",
                desc: "Un format détendu pour réseauter autour de la culture client.",
                icon: "afterwork",
                tag: "Networking",
              },
              {
                title: "Tendances RC",
                href: "/tendances",
                desc: "Les résultats de l'enquête annuelle sur la relation client en Côte d'Ivoire.",
                icon: "tendances",
                tag: "Étude",
              },
            ].map((p) => (
              <Link
                key={p.title}
                href={p.href}
                className="group relative overflow-hidden rounded-3xl border border-ink-100 bg-white p-7 transition-all hover:-translate-y-1 hover:shadow-soft"
              >
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-600">
                  <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d={PILLAR_ICONS[p.icon]} />
                  </svg>
                </div>
                <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-accent-500">{p.tag}</p>
                <h3 className="mt-2 font-display text-xl font-bold text-ink-900">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">{p.desc}</p>
                <p className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-600">
                  En savoir plus
                  <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M13 5l7 7-7 7" />
                  </svg>
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Speakers */}
      <section className="container-page py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Quelques speakers"
            title="Des intervenants de référence"
            description="Dirigeants, experts et innovateurs partagent la scène pour faire avancer la culture client en Afrique."
          />
          <Link href={`/edition/${EVENT.year}/speakers`} className="btn-outline">
            Tous les speakers
          </Link>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
          {SPEAKERS.slice(0, 5).map((s, i) => {
            const portraits = [
              "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
              "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
              "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=600&q=80",
              "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80",
              "https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=600&q=80",
            ];
            return (
            <article key={s.name} className="group">
              <div className="relative overflow-hidden rounded-2xl">
                <Image
                  src={portraits[i]}
                  alt={s.name}
                  width={400}
                  height={520}
                  className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="font-semibold text-white">{s.name}</p>
                  <p className="text-xs text-white/80">{s.role}{s.company ? ` · ${s.company}` : ""}</p>
                </div>
              </div>
            </article>
          );
          })}
        </div>
      </section>

      {/* Trophées teaser */}
      <section className="relative isolate overflow-hidden bg-ink-900 py-24 text-white">
        <Image
          src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=2000&q=80"
          alt=""
          fill
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-900 via-ink-900/90" />
        <div className="container-page relative grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Trophées Élites"
              title="Célébrer l'excellence de la relation client en Côte d'Ivoire"
              description="Plus de 40 marques distinguées chaque année dans une trentaine de catégories : services publics, secteur privé, prix d'honneur, prix spéciaux."
              light
            />
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/trophees/2023/laureats" className="btn-primary">
                Voir les lauréats 2023
              </Link>
              <Link href="/trophees/candidater" className="btn-ghost-light">
                Candidater
              </Link>
            </div>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-6">
            {LAUREATS_2023.slice(0, 6).map((l) => (
              <li key={l.category} className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                <p className="text-xs uppercase tracking-widest text-accent-300">{l.category}</p>
                <p className="mt-1 font-semibold text-white">{l.winner}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Testimonials */}
      <section className="container-page py-20">
        <SectionHeading eyebrow="Ils en parlent" title="Témoignages" />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure key={t.name} className="card flex h-full flex-col">
              <svg className="h-8 w-8 text-accent-500" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M7 7h4v4H7v2a4 4 0 004 4v2a6 6 0 01-6-6V7zm10 0h4v4h-4v2a4 4 0 004 4v2a6 6 0 01-6-6V7z" />
              </svg>
              <blockquote className="mt-4 flex-1 text-pretty text-base leading-relaxed text-ink-700">
                « {t.quote} »
              </blockquote>
              <figcaption className="mt-6 border-t border-ink-100 pt-4 text-sm">
                <p className="font-semibold text-ink-900">{t.name}</p>
                <p className="text-ink-500">{t.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Articles */}
      <section className="bg-ink-50 py-20">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Actualités" title="Le journal du salon" />
            <Link href="/articles" className="btn-outline">
              Tous les articles
            </Link>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {ARTICLES.slice(0, 3).map((a) => (
              <article key={a.slug} className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-soft">
                <Link href={`/articles/${a.slug}`} className="block overflow-hidden">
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
                    <Link href={`/articles/${a.slug}`} className="hover:text-brand-600">
                      {a.title}
                    </Link>
                  </h3>
                  <p className="mt-3 line-clamp-2 text-sm text-ink-600">{a.excerpt}</p>
                  <p className="mt-6 text-xs text-ink-500">
                    {new Date(a.date).toLocaleDateString("fr-FR", { day: "2-digit", month: "long", year: "numeric" })}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-page py-20">
        <div className="relative overflow-hidden rounded-3xl bg-hero-grad p-10 text-white sm:p-14">
          <div className="absolute -right-10 top-10 h-64 w-64 rounded-full bg-accent-500/30 blur-3xl" />
          <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="eyebrow-light">Inscription</p>
              <h2 className="mt-3 text-balance font-display text-3xl font-bold sm:text-4xl">
                Réservez votre badge gratuit pour l&apos;édition {EVENT.year}
              </h2>
              <p className="mt-4 max-w-xl text-white/80">
                Rejoignez plus de 1 500 décideurs, marques et opérateurs venus de toute l&apos;Afrique de l&apos;Ouest.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <Link href="/visiter/badge" className="btn-primary">
                Mon badge gratuit
              </Link>
              <Link href="/visiter/pass-vip" className="btn-ghost-light">
                Pass VIP
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
