import type { Metadata } from "next";
import { outline } from "@/lib/akademia/kursi";
import AkademiaHome from "@/components/akademia/AkademiaHome";

const URL = "https://www.mjetmarket.com/akademia";
const TITLE = "Kurs mekanike auto falas, online në shqip";
const DESCRIPTION = "Mëso mekanikën e makinës falas: motori, elektriku, frenat, kambio, hibridet dhe diagnostikimi. Mësime në shqip dhe anglisht, provime, modele 3D dhe certifikatë përfundimi.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: `${TITLE} | MjetMarket`,
    description: DESCRIPTION,
    url: URL,
    siteName: "MjetMarket",
    locale: "sq_AL",
    type: "website",
    images: [{ url: "/akademia/motori.jpg", width: 1000, height: 857, alt: "Model 3D i motorit në Akademinë MjetMarket" }],
  },
};

export default function AkademiaPage() {
  const modules = outline();
  // Vetëm titujt e programit: përmbajtja e mësimeve mbetet pas hyrjes me llogari.
  const courseJsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "Kurs mekanike auto",
    description: DESCRIPTION,
    url: URL,
    inLanguage: ["sq", "en"],
    isAccessibleForFree: true,
    provider: { "@type": "Organization", name: "MjetMarket", sameAs: "https://www.mjetmarket.com" },
    offers: { "@type": "Offer", category: "Free", price: 0, priceCurrency: "EUR" },
    syllabusSections: modules.map((m) => ({ "@type": "Syllabus", name: m.t.sq, description: m.d.sq })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd) }} />
      <AkademiaHome modules={modules} />
    </>
  );
}
