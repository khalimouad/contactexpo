import Image from "next/image";
import Link from "next/link";
import { EVENT } from "@/content/event";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink-900 text-white">
      <Image
        src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=2000&q=80"
        alt=""
        fill
        priority
        className="object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-hero-grad" aria-hidden />
      <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-accent-500/30 blur-3xl" aria-hidden />
      <div className="absolute -right-32 top-20 h-96 w-96 rounded-full bg-brand-500/40 blur-3xl" aria-hidden />

      <div className="container-page relative grid min-h-[calc(100vh-5rem)] items-center gap-12 py-20 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-accent-300 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-300" /> {EVENT.edition}ᵉ édition · {EVENT.dateLabel}
          </span>
          <h1 className="mt-6 text-balance font-display text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl">
            {EVENT.hero.title}
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-white/80">{EVENT.hero.sub}</p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link href="/visiter/badge" className="btn-primary">
              Réserver mon badge gratuit
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </Link>
            <Link href={`/edition/${EVENT.year}/programme`} className="btn-ghost-light">
              Voir le programme
            </Link>
          </div>

          <dl className="mt-14 grid max-w-2xl grid-cols-2 gap-6 sm:grid-cols-4">
            {EVENT.stats.map((s) => (
              <div key={s.label}>
                <dt className="text-xs font-medium uppercase tracking-widest text-white/60">{s.label}</dt>
                <dd className="mt-1 font-display text-3xl font-bold text-white">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hidden lg:col-span-5 lg:block">
          <div className="relative">
            <div className="absolute -left-6 -top-6 h-32 w-32 rounded-full border border-white/20" />
            <div className="absolute -right-10 bottom-10 h-48 w-48 rounded-full border border-white/10" />
            <div className="overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1591115765373-5207764f72e7?auto=format&fit=crop&w=1200&q=80"
                alt="Conférence Contact Expo Africa"
                width={780}
                height={950}
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 w-60 rounded-2xl border border-white/15 bg-ink-900/80 p-4 backdrop-blur">
              <p className="text-xs uppercase tracking-widest text-accent-300">Lieu</p>
              <p className="mt-1 font-semibold text-white">
                {EVENT.venue} · {EVENT.city}
              </p>
              <p className="text-xs text-white/60">{EVENT.country}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
