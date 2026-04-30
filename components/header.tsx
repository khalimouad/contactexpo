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
    href: "/sponsoriser/pourquoi",
    children: [
      { label: "Pourquoi sponsoriser", href: "/sponsoriser/pourquoi" },
      { label: "Formules", href: "/sponsoriser/formules" },
    ],
  },
  {
    label: "Exposer",
    href: "/exposer/qui-expose",
    children: [
      { label: "Qui expose ?", href: "/exposer/qui-expose" },
      { label: "Secteurs", href: "/exposer/secteurs" },
    ],
  },
  {
    label: "Visiter",
    href: "/visiter/badge",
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

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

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
            onClick={() => setOpen(true)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink-200 text-ink-800 lg:hidden"
            aria-label="Ouvrir le menu"
            aria-expanded={open}
            aria-controls="mobile-drawer"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-50 lg:hidden ${open ? "pointer-events-auto" : "pointer-events-none"}`}
        aria-hidden={!open}
      >
        {/* Backdrop */}
        <button
          type="button"
          aria-label="Fermer le menu"
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-ink-900/60 backdrop-blur-sm transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Drawer panel — slides in from the right */}
        <aside
          id="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navigation"
          className={`absolute right-0 top-0 flex h-full w-[88%] max-w-sm flex-col overflow-y-auto bg-white shadow-2xl transition-transform duration-300 ease-out ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-ink-100 px-5 py-4">
            <Logo />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="grid h-10 w-10 place-items-center rounded-full border border-ink-200 text-ink-800 hover:bg-ink-50"
              aria-label="Fermer le menu"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <nav className="flex flex-col gap-1 px-3 py-4" aria-label="Menu mobile">
            {NAV.map((item) => (
              <details key={item.href} className="group rounded-xl px-2">
                <summary className="flex cursor-pointer items-center justify-between rounded-xl px-2 py-3 text-base font-semibold text-ink-900 hover:bg-ink-50">
                  <Link href={item.href} onClick={() => setOpen(false)}>
                    {item.label}
                  </Link>
                  {item.children && (
                    <svg
                      className="h-4 w-4 text-ink-400 transition-transform group-open:rotate-180"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  )}
                </summary>
                {item.children && (
                  <ul className="mb-2 ml-2 mt-1 flex flex-col gap-0.5 border-l-2 border-brand-100 pl-3">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link
                          href={c.href}
                          onClick={() => setOpen(false)}
                          className="block rounded-lg px-3 py-2 text-sm text-ink-600 hover:bg-brand-50 hover:text-brand-700"
                        >
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </details>
            ))}
          </nav>

          <div className="mt-auto border-t border-ink-100 p-5">
            <Link href="/visiter/badge" onClick={() => setOpen(false)} className="btn-primary w-full">
              Mon badge gratuit
            </Link>
            <p className="mt-4 text-xs text-ink-500">
              Vendredi 8 novembre 2024 · Radisson Blu, Abidjan
            </p>
            <div className="mt-4 flex gap-2">
              {(
                [
                  { label: "Facebook", path: "M22 12a10 10 0 10-11.6 9.9v-7H8v-3h2.4V9.7c0-2.4 1.4-3.7 3.6-3.7 1 0 2.1.2 2.1.2v2.3h-1.2c-1.2 0-1.5.7-1.5 1.5V12h2.6l-.4 3h-2.2v7A10 10 0 0022 12z" },
                  { label: "LinkedIn", path: "M19 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2zM8.3 18.3H5.7V10h2.6v8.3zM7 8.8a1.5 1.5 0 110-3 1.5 1.5 0 010 3zm11.3 9.5h-2.6V14c0-1-.4-1.7-1.4-1.7-.8 0-1.2.5-1.4 1-.1.2-.1.5-.1.7v4.3H10s0-7 0-7.7h2.6v1.1c.3-.5 1-1.3 2.5-1.3 1.8 0 3.2 1.2 3.2 3.7v4.2z" },
                  { label: "YouTube", path: "M21.6 7.2a2.5 2.5 0 00-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 002.4 7.2 26 26 0 002 12a26 26 0 00.4 4.8 2.5 2.5 0 001.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 001.8-1.8A26 26 0 0022 12a26 26 0 00-.4-4.8zM10 15V9l5 3-5 3z" },
                ] as const
              ).map((s) => (
                <a
                  key={s.label}
                  href="#"
                  aria-label={s.label}
                  className="grid h-9 w-9 place-items-center rounded-full bg-ink-100 text-ink-600 hover:bg-brand-500 hover:text-white"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </header>
  );
}
