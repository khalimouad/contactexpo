export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
}) {
  return (
    <div className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className={light ? "eyebrow-light" : "eyebrow"}>{eyebrow}</p>}
      <h2 className={`mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl ${light ? "text-white" : "text-ink-900"}`}>
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-pretty text-base leading-relaxed ${light ? "text-white/75" : "text-ink-600"}`}>
          {description}
        </p>
      )}
    </div>
  );
}
