import { About, Formations } from "@/components/About";
import { Avis } from "@/components/Avis";
import { Domaines } from "@/components/Domaines";
import { FinalCta, Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero, Manifeste } from "@/components/Hero";
import { Infos } from "@/components/Infos";
import { InstagramSection } from "@/components/InstagramSection";
import { Profilage } from "@/components/Profilage";
import { RendezVous } from "@/components/RendezVous";
import { Ressources } from "@/components/Ressources";
import { StickyCta } from "@/components/StickyCta";
import { isPlaceholder, site } from "@/lib/site";

/* Données structurées : LocalBusiness (et non MedicalBusiness). */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${site.url}/#cabinet`,
  name: site.name,
  description: site.description,
  url: site.url,
  image: `${site.url}/images/partage.jpg`,
  logo: `${site.url}/logo-carre.png`,
  priceRange: `${site.consultation.price} à ${site.oncologie.price}`,
  ...(isPlaceholder(site.email) ? {} : { email: site.email }),
  telephone: site.phoneE164,
  address: site.cabinets.map((cabinet) => ({
    "@type": "PostalAddress",
    streetAddress: cabinet.rue,
    postalCode: cabinet.codePostal,
    addressLocality: cabinet.ville,
    addressCountry: "BE",
  })),
  areaServed: [
    { "@type": "City", name: "Bruxelles" },
    { "@type": "Country", name: "Belgique" },
    { "@type": "Country", name: "Maroc" },
  ],
  founder: {
    "@type": "Person",
    name: "Asma",
    jobTitle: "Nutrithérapeute",
  },
  knowsAbout: ["Nutrithérapie", "Profilage alimentaire"],
  sameAs: [site.instagramUrl],
  makesOffer: [
    { name: "Appel découverte", price: 0 },
    { name: "Consultation de nutrithérapie", price: site.consultation.priceValue },
    { name: "Consultation d'oncologie fonctionnelle", price: site.oncologie.priceValue },
  ].map((offre) => ({
    "@type": "Offer",
    ...offre,
    priceCurrency: "EUR",
    availability: "https://schema.org/InStock",
  })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Header />
      <main>
        <Hero />
        <Manifeste />
        <About />
        <Formations />
        <Profilage />
        <Domaines />
        <RendezVous />
        <Ressources />
        <Avis />
        <InstagramSection />
        <Infos />
        <FinalCta />
      </main>
      <Footer />
      <StickyCta />
    </>
  );
}
