"use client";

import { useState } from "react";

export function ContactForm() {
  const [done, setDone] = useState(false);
  if (done) {
    return (
      <div className="rounded-3xl border border-brand-200 bg-brand-50 p-10 text-center">
        <p className="font-display text-2xl font-bold text-brand-700">Message envoyé</p>
        <p className="mt-2 text-ink-700">Nous vous recontactons dans les plus brefs délais.</p>
      </div>
    );
  }
  return (
    <form
      className="grid gap-4 rounded-3xl border border-ink-100 bg-white p-6 shadow-soft sm:p-8"
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <input className="rounded-xl border border-ink-200 px-4 py-3 text-sm" name="name" required placeholder="Nom complet" />
        <input className="rounded-xl border border-ink-200 px-4 py-3 text-sm" type="email" name="email" required placeholder="Email" />
      </div>
      <input className="rounded-xl border border-ink-200 px-4 py-3 text-sm" name="subject" placeholder="Sujet" />
      <textarea className="min-h-[160px] rounded-xl border border-ink-200 px-4 py-3 text-sm" name="message" required placeholder="Votre message" />
      <p className="text-xs text-ink-500">
        En envoyant ce formulaire, vous acceptez que vos données soient utilisées pour vous recontacter. Voir notre{" "}
        <a className="text-brand-600 underline-offset-4 hover:underline" href="/politique-confidentialite">
          politique de confidentialité
        </a>
        .
      </p>
      <button type="submit" className="btn-primary self-start">
        Envoyer
      </button>
    </form>
  );
}
