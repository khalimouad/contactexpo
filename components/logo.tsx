type Variant = "light" | "dark";

export function Logo({ variant = "dark", className }: { variant?: Variant; className?: string }) {
  const text = variant === "light" ? "text-white" : "text-ink-900";
  const accent = variant === "light" ? "text-accent-300" : "text-accent-500";
  return (
    <div className={`flex items-center gap-2 font-display font-bold tracking-tight ${className ?? ""}`}>
      <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden>
        <defs>
          <linearGradient id="lg" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#267A48" />
            <stop offset="100%" stopColor="#143d24" />
          </linearGradient>
        </defs>
        <rect width="40" height="40" rx="10" fill="url(#lg)" />
        <path
          d="M11 20.5c0-5.2 4.2-9.5 9.5-9.5 3.4 0 6.4 1.8 8.1 4.5l-3.4 2c-1-1.6-2.7-2.6-4.7-2.6-3.1 0-5.5 2.5-5.5 5.6s2.4 5.6 5.5 5.6c2 0 3.7-1 4.7-2.6l3.4 2c-1.7 2.7-4.7 4.5-8.1 4.5-5.3 0-9.5-4.3-9.5-9.5z"
          fill="#F77F00"
        />
        <circle cx="29.5" cy="11.5" r="2" fill="#F77F00" />
      </svg>
      <span className={`flex flex-col leading-none ${text}`}>
        <span className="text-base">
          Contact <span className={accent}>Expo</span>
        </span>
        <span className="text-[0.65rem] font-medium uppercase tracking-[0.2em] opacity-70">Africa</span>
      </span>
    </div>
  );
}
