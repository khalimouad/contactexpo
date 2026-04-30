"use client";

import { useState } from "react";
import Image from "next/image";
import { PageHeader } from "@/components/page-header";
import { PHOTOS } from "@/content/photos";

export default function TendancesPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      <PageHeader
        eyebrow="Tendances 2024"
        title="Les résultats de l'enquête sur les tendances de la relation client"
        description="Le baromètre annuel des attentes et des perceptions des clients ivoiriens, restitué en avant-première lors de la cérémonie d'ouverture du salon."
        breadcrumb={[{ label: "Tendances" }]}
      />
      <section className="container-page py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Image
              src={PHOTOS.tendances}
              alt="Présentation des tendances de la relation client"
              width={1000}
              height={700}
              sizes="(min-width:1024px) 50vw, 100vw"
              className="aspect-[4/3] w-full rounded-3xl object-cover shadow-soft"
            />
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                { v: "92 %", l: "Insatisfaction client" },
                { v: "78 %", l: "Salariés mitigés" },
                { v: "+1 200", l: "Répondants" },
              ].map((s) => (
                <div key={s.l} className="rounded-2xl border border-ink-100 bg-white p-4 text-center">
                  <p className="font-display text-2xl font-bold text-brand-600">{s.v}</p>
                  <p className="mt-1 text-xs uppercase tracking-widest text-ink-500">{s.l}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-6">
            <p className="eyebrow">Téléchargement</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-ink-900">Recevez le rapport CLIENT MAG 2024</h2>
            <p className="mt-3 text-ink-600">
              Renseignez votre email professionnel pour recevoir l&apos;intégralité du rapport (PDF, ~40 pages).
            </p>

            {submitted ? (
              <div className="mt-8 rounded-3xl border border-brand-200 bg-brand-50 p-8">
                <p className="font-display text-xl font-bold text-brand-700">Merci !</p>
                <p className="mt-2 text-sm text-ink-700">Le rapport vous sera envoyé dans quelques minutes.</p>
              </div>
            ) : (
              <form
                className="mt-6 space-y-4 rounded-3xl border border-ink-100 bg-white p-6 shadow-soft"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <input className="rounded-xl border border-ink-200 px-4 py-2.5 text-sm" name="firstName" placeholder="Prénom" required />
                  <input className="rounded-xl border border-ink-200 px-4 py-2.5 text-sm" name="lastName" placeholder="Nom" required />
                </div>
                <input className="w-full rounded-xl border border-ink-200 px-4 py-2.5 text-sm" type="email" name="email" placeholder="Email professionnel" required />
                <input className="w-full rounded-xl border border-ink-200 px-4 py-2.5 text-sm" name="company" placeholder="Société" />
                <button type="submit" className="btn-primary w-full">Recevoir le rapport</button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
