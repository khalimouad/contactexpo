"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "./logo";

const NAV: { label: string; href: string; children?: { label: string; href: string }[] }[] = [
  { label: "Édition 2024", href: "/edition/2024" },
  {
    label: "Trophées",
    href: "/trophees",
    children: [
      { label: "Présentation", href: "/trophees" },
      { label: "Lauréats 2023", href: "/trophees/2023/laureats" },
      { label: "Candidater", href: "/trophees/candidater" },
    ],
  },
  {
    label: "Sponsoriser",
    href: "/sponsoriser",
    children: [
      { label: "Pourquoi sponsoriser", href: "/sponsoriser/pourquoi" },
      { label: "Formules", href: "/sponsoriser/formules" },
    ],
  },
  {
    label: "Exposer",
    href: "/exposer",
    children: [
      { label: "Qui expose ?", href: "/exposer/qui-expose" },
      { label: "Secteurs", href: "/exposer/secteurs" },
    ],
  },
  {
    label: "Visiter",
    href: "/visiter",
    children: [
      { label: "Badge participant", href: "/visiter/badge" },
      { label: "Pass VIP", href: "/visiter/pass-vip" },
      { label: "Infos pratiques", href: "/visiter/infos-pratiques" },
    ],
  },
  { label: "Articles", href: "/articles" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all ${
        scrolled ? "bg-white/95 shadow-soft backdrop-blur" : "bg-white/80 backdrop-blur"
      }`}
    >
      <div className="container-page flex h-20 items-center justify-between gap-6">
        <Link href="/" className="flex items-center" aria-label="Accueil Contact Expo Africa">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigation principale">
          {NAV.map((item) => (
            <div key={item.href} className="group relative">
              <Link
                href={item.href}
                className="rounded-full px-3 py-2 text-sm font-medium text-ink-700 transition-colors hover:bg-brand-50 hover:text-brand-700"
              >
                {item.label}
              </Link>
              {item.children && (
                <div className="invisible absolute left-0 top-full pt-2 opacity-0 transition-all group-hover:visible group-hover:opacity-100">
                  <div className="w-56 overflow-hidden rounded-2xl border border-ink-100 bg-white p-2 shadow-soft">
                    {item.children.map((c) => (
                      <Link
                        key={c.href}
                        href={c.href}
                        className="block rounded-xl px-3 py-2 text-sm text-ink-700 hover:bg-brand-50 hover:text-brand-700"
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/visiter/badge" className="btn-primary hidden sm:inline-flex">
            Mon badge gratuit
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink-200 text-ink-800 lg:hidden"
            aria-label="Ouvrir le menu"
            aria-expanded={open}
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-ink-100 bg-white lg:hidden">
          <nav className="container-page flex flex-col py-3" aria-label="Menu mobile">
            {NAV.map((item) => (
              <details key={item.href} className="group border-b border-ink-100 py-2 last:border-0">
                <summary className="flex cursor-pointer items-center justify-between text-sm font-semibold text-ink-800">
                  <Link href={item.href} onClick={() => setOpen(false)}>
                    {item.label}
                  </Link>
                  {item.children && (
                    <svg className="h-4 w-4 transition-transform group-open:rotate-180" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  )}
                </summary>
                {item.children && (
                  <div className="mt-2 flex flex-col gap-1 pl-3">
                    {item.children.map((c) => (
                      <Link
                        key={c.href}
                        href={c.href}
                        onClick={() => setOpen(false)}
                        className="rounded-lg px-2 py-1.5 text-sm text-ink-600 hover:bg-brand-50 hover:text-brand-700"
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                )}
              </details>
            ))}
            <Link href="/visiter/badge" onClick={() => setOpen(false)} className="btn-primary mt-3 w-full">
              Mon badge gratuit
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
