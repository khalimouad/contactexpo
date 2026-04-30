import { PageHeader } from "@/components/page-header";

export const metadata = { title: "Politique de confidentialité" };

export default function ConfidentialitePage() {
  return (
    <>
      <PageHeader
        eyebrow="Légal"
        title="Politique de confidentialité"
        breadcrumb={[{ label: "Politique de confidentialité" }]}
      />
      <section className="container-page py-16">
        <div className="prose prose-lg mx-auto max-w-3xl text-ink-700">
          <p>
            Cette politique décrit l&apos;usage qui est fait de vos données lorsque vous interagissez avec le site
            contactexpo.net.
          </p>
          <h2 className="mt-8 font-display text-2xl font-bold text-ink-900">Données collectées</h2>
          <ul>
            <li>Formulaire de badge : civilité, nom, email, téléphone, société, fonction, secteur, pays.</li>
            <li>Formulaire de contact : nom, email, message.</li>
            <li>Newsletter : adresse email.</li>
          </ul>
          <h2 className="mt-8 font-display text-2xl font-bold text-ink-900">Finalités</h2>
          <p>
            Vos données sont utilisées exclusivement pour gérer votre inscription au salon, vous adresser les
            informations sollicitées, et vous tenir informé·e des prochaines éditions.
          </p>
          <h2 className="mt-8 font-display text-2xl font-bold text-ink-900">Vos droits</h2>
          <p>
            Vous disposez d&apos;un droit d&apos;accès, de rectification et de suppression de vos données. Pour
            l&apos;exercer, contactez-nous à info@contactexpo.net.
          </p>
        </div>
      </section>
    </>
  );
}
