"use client";

import { useState } from "react";

export function NewsletterForm({ className }: { className?: string }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "ok">("idle");

  return (
    <form
      className={`flex gap-2 ${className ?? ""}`}
      onSubmit={(e) => {
        e.preventDefault();
        if (!email) return;
        setStatus("ok");
        setEmail("");
      }}
    >
      <label className="sr-only" htmlFor="nl-email">
        Email
      </label>
      <input
        id="nl-email"
        required
        type="email"
        placeholder="votre@email.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="min-w-0 flex-1 rounded-full border border-white/15 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/50 focus:border-accent-300 focus:outline-none focus:ring-2 focus:ring-accent-300"
      />
      <button type="submit" className="rounded-full bg-accent-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-accent-600">
        S&apos;inscrire
      </button>
      {status === "ok" && (
        <p className="sr-only" role="status">
          Merci, vous êtes inscrit.
        </p>
      )}
    </form>
  );
}
