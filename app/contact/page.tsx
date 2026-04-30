import { PageHeader } from "@/components/page-header";
import { ContactForm } from "@/components/contact-form";

export const metadata = { title: "Contactez-nous" };

const OFFICES = [
  {
    country: "Côte d'Ivoire",
    address: "02 BP 405 Abidjan 02",
    phone: "+225 87 41 72 46",
    email: "info@contactexpo.net",
  },
  {
    country: "Maroc",
    address: "34 Boulevard Chefchaouni, Aïn Sebaa, Casablanca",
    phone: "+212 603 614 437",
    email: "qualivoire@qualivoire.com",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Parlons de votre projet"
        description="Une question sur le salon, un dossier de sponsoring ou une candidature aux Trophées ? Nos équipes répondent sous 48 h ouvrées."
        breadcrumb={[{ label: "Contact" }]}
      />
      <section className="container-page py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
          <aside className="space-y-6 lg:col-span-5">
            {OFFICES.map((o) => (
              <div key={o.country} className="card">
                <p className="text-xs font-semibold uppercase tracking-widest text-accent-500">Bureau</p>
                <h2 className="mt-2 font-display text-xl font-bold text-ink-900">{o.country}</h2>
                <p className="mt-3 text-sm text-ink-600">{o.address}</p>
                <p className="mt-1 text-sm text-ink-700">
                  <a href={`tel:${o.phone.replace(/\s/g, "")}`} className="hover:text-brand-600">
                    {o.phone}
                  </a>
                </p>
                <p className="text-sm text-ink-700">
                  <a href={`mailto:${o.email}`} className="hover:text-brand-600">
                    {o.email}
                  </a>
                </p>
              </div>
            ))}
            <div className="rounded-3xl bg-ink-900 p-6 text-white">
              <p className="eyebrow-light">Horaires</p>
              <p className="mt-2 font-display text-lg font-bold">Lundi – Vendredi · 9h00 – 18h30</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
