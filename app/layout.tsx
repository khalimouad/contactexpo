import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { JsonLd } from "@/components/json-ld";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://contactexpo.net"),
  title: {
    default: "Contact Expo Africa — Salon de la relation client en Côte d'Ivoire",
    template: "%s · Contact Expo Africa",
  },
  description:
    "Le plus grand salon entièrement dédié à la relation client en Côte d'Ivoire. Trophées Élites, Assises, panels et networking à Abidjan.",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Contact Expo Africa",
    title: "Contact Expo Africa — Salon de la relation client en Côte d'Ivoire",
    description:
      "Le plus grand salon entièrement dédié à la relation client en Côte d'Ivoire. Trophées Élites, Assises, panels et networking à Abidjan.",
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={montserrat.variable}>
      <body className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <JsonLd />
      </body>
    </html>
  );
}
