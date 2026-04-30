import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { AGENDA_2024 } from "@/content/agenda";
import { EVENT } from "@/content/event";

export function generateStaticParams() {
  return [{ year: "2024" }, { year: "2023" }];
}

export async function generateMetadata({ params }: { params: Promise<{ year: string }> }) {
  const { year } = await params;
  return { title: `Programme ${year}` };
}

const TYPE_LABEL: Record<string, { label: string; tone: string }> = {
  open: { label: "Accueil", tone: "bg-ink-100 text-ink-700" },
  plenary: { label: "Plénière", tone: "bg-brand-100 text-brand-700" },
  ceremony: { label: "Cérémonie", tone: "bg-accent-100 text-accent-700" },
  panel: { label: "Panel", tone: "bg-brand-50 text-brand-700" },
  break: { label: "Pause", tone: "bg-ink-50 text-ink-500" },
  keynote: { label: "Keynote", tone: "bg-accent-50 text-accent-700" },
};

export default async function ProgrammePage({ params }: { params: Promise<{ year: string }> }) {
  const { year } = await params;
  if (!["2024", "2023"].includes(year)) notFound();

  return (
    <>
      <PageHeader
        eyebrow={`Programme · ${year}`}
        title={`Le programme complet — ${EVENT.dateLabel}`}
        description={`Une journée intense au ${EVENT.venue} à ${EVENT.city} : trophées, panels, keynotes et networking.`}
        breadcrumb={[
          { label: `Édition ${year}`, href: `/edition/${year}` },
          { label: "Programme" },
        ]}
        cta={[
          { label: "Réserver mon badge", href: "/visiter/badge" },
          { label: "Télécharger l'agenda (.ics)", href: "#" },
        ]}
      />

      <section className="container-page py-16">
        <ol className="relative border-l-2 border-dashed border-ink-200 pl-8">
          {AGENDA_2024.map((it, i) => {
            const meta = TYPE_LABEL[it.type ?? "plenary"];
            return (
              <li key={i} className="relative pb-10 last:pb-0">
                <span className="absolute -left-[2.4rem] top-1.5 grid h-6 w-6 place-items-center rounded-full bg-white">
                  <span className="h-3 w-3 rounded-full bg-brand-500" />
                </span>
                <div className="rounded-3xl border border-ink-100 bg-white p-6 shadow-soft">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-sm font-bold text-brand-600">
                      {it.start}
                      {it.end ? ` – ${it.end}` : ""}
                    </span>
                    <span className={`rounded-full px-3 py-0.5 text-xs font-semibold ${meta.tone}`}>{meta.label}</span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-ink-900">{it.title}</h3>
                  {it.speakers && (
                    <p className="mt-2 text-sm text-ink-600">
                      <span className="text-ink-500">Avec : </span>
                      {it.speakers.join(", ")}
                    </p>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </section>
    </>
  );
}
