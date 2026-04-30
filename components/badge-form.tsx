"use client";

import { useState } from "react";

const PROFILES = ["Visiteur", "Journaliste", "Exposant", "Sponsor", "Speaker", "Officiel", "Congressiste"] as const;
const SECTORS = ["Banque & Assurance", "Télécoms & TIC", "Centres d'appels", "Communication & Marketing", "Conseil & Formation", "Industrie & Distribution", "Service public", "Autre"];
const COUNTRIES = ["Côte d'Ivoire", "Maroc", "Sénégal", "Cameroun", "Burkina Faso", "Mali", "France", "Autre"];

export function BadgeForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="rounded-3xl border border-brand-200 bg-brand-50 p-10 text-center">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-brand-500 text-white">
          <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="mt-6 font-display text-2xl font-bold text-ink-900">Votre badge est en route</h3>
        <p className="mt-2 text-ink-600">Vous recevrez votre confirmation par e-mail dans quelques minutes.</p>
      </div>
    );
  }

  return (
    <form
      className="grid gap-5 rounded-3xl border border-ink-100 bg-white p-6 shadow-soft sm:p-8"
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
    >
      <div className="grid gap-5 sm:grid-cols-3">
        <Field label="Civilité">
          <select className="select" name="civilite" defaultValue="M.">
            <option>M.</option>
            <option>Mlle</option>
            <option>Mme</option>
          </select>
        </Field>
        <Field label="Nom & prénom" required className="sm:col-span-2">
          <input className="input" name="name" required />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Email" required>
          <input className="input" type="email" name="email" required placeholder="vous@entreprise.com" />
        </Field>
        <Field label="Téléphone">
          <input className="input" type="tel" name="phone" placeholder="+225 XX XX XX XX XX" />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Société">
          <input className="input" name="company" />
        </Field>
        <Field label="Fonction">
          <input className="input" name="role" />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Secteur d'activité">
          <select className="select" name="sector" defaultValue="">
            <option value="" disabled>Sélectionnez…</option>
            {SECTORS.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </Field>
        <Field label="Pays">
          <select className="select" name="country" defaultValue="Côte d'Ivoire">
            {COUNTRIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Vous êtes">
        <div className="flex flex-wrap gap-2">
          {PROFILES.map((p) => (
            <label key={p} className="cursor-pointer">
              <input type="radio" name="profile" value={p} className="peer sr-only" defaultChecked={p === "Visiteur"} />
              <span className="block rounded-full border border-ink-200 px-4 py-1.5 text-sm text-ink-700 transition-colors peer-checked:border-brand-500 peer-checked:bg-brand-500 peer-checked:text-white">
                {p}
              </span>
            </label>
          ))}
        </div>
      </Field>

      <label className="flex items-start gap-3 text-sm text-ink-700">
        <input type="checkbox" name="tendances" className="mt-1 h-4 w-4 rounded border-ink-300 text-brand-500" />
        <span>J&apos;assiste à la cérémonie de présentation des tendances de la relation client.</span>
      </label>

      <input type="text" name="hp" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <button type="submit" className="btn-primary w-full sm:w-auto sm:self-start">
        Recevoir mon badge
      </button>

      <style>{`
        .input, .select { width:100%; border-radius: 0.75rem; border: 1px solid #d4d8da; padding: 0.65rem 0.85rem; background:#fff; font-size: 0.875rem; outline: none; transition: border-color .15s, box-shadow .15s; }
        .input:focus, .select:focus { border-color: #267A48; box-shadow: 0 0 0 3px rgba(38,122,72,.15); }
      `}</style>
    </form>
  );
}

function Field({ label, required, children, className }: { label: string; required?: boolean; children: React.ReactNode; className?: string }) {
  return (
    <label className={`block ${className ?? ""}`}>
      <span className="mb-1.5 block text-sm font-medium text-ink-700">
        {label}
        {required && <span className="text-accent-500"> *</span>}
      </span>
      {children}
    </label>
  );
}
