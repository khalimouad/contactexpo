import { PageHeader } from "@/components/page-header";

export const metadata = { title: "Mentions légales" };

export default function MentionsLegalesPage() {
  return (
    <>
      <PageHeader eyebrow="Légal" title="Mentions légales" breadcrumb={[{ label: "Mentions légales" }]} />
      <section className="container-page py-16">
        <div className="prose prose-lg mx-auto max-w-3xl text-ink-700">
          <h2 className="font-display text-2xl font-bold text-ink-900">Éditeur</h2>
          <p>
            Le site contactexpo.net est édité par Qualivoire Conseil, organisateur du salon Contact Expo Africa.
            <br />
            34 Boulevard Chefchaouni, Aïn Sebaa, Casablanca · 02 BP 405 Abidjan 02.
          </p>
          <h2 className="mt-8 font-display text-2xl font-bold text-ink-900">Contact</h2>
          <p>
            Email : info@contactexpo.net · Téléphone : +212 603 614 437 / +225 87 41 72 46
          </p>
          <h2 className="mt-8 font-display text-2xl font-bold text-ink-900">Hébergement</h2>
          <p>Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, États-Unis.</p>
          <h2 className="mt-8 font-display text-2xl font-bold text-ink-900">Propriété intellectuelle</h2>
          <p>
            L&apos;ensemble des contenus présents sur ce site (textes, images, logos, graphismes) est protégé par le
            droit d&apos;auteur. Toute reproduction est soumise à autorisation préalable.
          </p>
        </div>
      </section>
    </>
  );
}
