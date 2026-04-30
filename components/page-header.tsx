import Link from "next/link";

export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumb,
  cta,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumb?: { label: string; href?: string }[];
  cta?: { label: string; href: string }[];
}) {
  return (
    <section className="relative isolate overflow-hidden border-b border-ink-100 bg-gradient-to-br from-brand-50 via-white to-accent-50/40">
      <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-100/70 blur-3xl" aria-hidden />
      <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-accent-100/60 blur-3xl" aria-hidden />
      <div className="container-page relative py-16 lg:py-24">
        {breadcrumb && (
          <nav aria-label="Fil d'ariane" className="mb-6 flex items-center gap-2 text-sm text-ink-500">
            <Link href="/" className="hover:text-brand-600">
              Accueil
            </Link>
            {breadcrumb.map((b, i) => (
              <span key={i} className="flex items-center gap-2">
                <span aria-hidden>/</span>
                {b.href ? (
                  <Link href={b.href} className="hover:text-brand-600">
                    {b.label}
                  </Link>
                ) : (
                  <span className="text-ink-700">{b.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="mt-4 max-w-3xl text-balance font-display text-4xl font-bold text-ink-900 sm:text-5xl">{title}</h1>
        {description && <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-ink-600">{description}</p>}
        {cta && (
          <div className="mt-8 flex flex-wrap gap-3">
            {cta.map((c, i) => (
              <Link key={c.href} href={c.href} className={i === 0 ? "btn-primary" : "btn-outline"}>
                {c.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
