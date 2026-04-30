import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { SPEAKERS } from "@/content/agenda";

export function generateStaticParams() {
  return [{ year: "2024" }, { year: "2023" }];
}

export async function generateMetadata({ params }: { params: Promise<{ year: string }> }) {
  const { year } = await params;
  return { title: `Speakers ${year}` };
}

export default async function SpeakersPage({ params }: { params: Promise<{ year: string }> }) {
  const { year } = await params;
  if (!["2024", "2023"].includes(year)) notFound();
  return (
    <>
      <PageHeader
        eyebrow={`Speakers · ${year}`}
        title="Une scène pour les voix qui font bouger la relation client"
        description="Dirigeants, fondateurs et expert·es prennent la parole pour partager leurs convictions et leurs résultats."
        breadcrumb={[{ label: `Édition ${year}`, href: `/edition/${year}` }, { label: "Speakers" }]}
      />
      <section className="container-page py-16">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SPEAKERS.map((s) => (
            <li key={s.name} className="card">
              <div className="flex items-center gap-4">
                <div className="grid h-14 w-14 place-items-center rounded-full bg-brand-50 font-display text-lg font-bold text-brand-600">
                  {s.name
                    .split(" ")
                    .map((p) => p[0])
                    .slice(0, 2)
                    .join("")}
                </div>
                <div>
                  <p className="font-display text-lg font-bold text-ink-900">{s.name}</p>
                  <p className="text-sm text-ink-600">
                    {s.role}
                    {s.company ? ` · ${s.company}` : ""}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
