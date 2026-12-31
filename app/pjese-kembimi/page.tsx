import type { Metadata } from "next";
import { Suspense } from "react";
import PjeseKembimiClient from "./PjeseKembimiClient";
import { partCategories } from "../../data/partCategories";
import { createClient } from "@/lib/supabase-server";

const BASE = "https://www.mjetmarket.com";

interface PageProps {
  searchParams: Promise<{ category?: string; quality?: string; make?: string }>;
}

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const { category, quality, make } = await searchParams;

  const qualityLabel: Record<string, string> = {
    oem: "OEM Origjinale", ekuivalente: "Ekuivalente", ekonomike: "Ekonomike",
  };

  let title = "Pjesë Këmbimi & Servise Auto | MjetMarket";
  let description =
    "Porosit pjesë këmbimi dhe gjej servise të besuara për makinën tënde në Shqipëri. Filtra OEM, ekuivalente dhe ekonomike.";

  if (category && make) {
    title = `${category} për ${make} — Çmimi dhe Oferta | MjetMarket`;
    description = `Gjej ${category.toLowerCase()} të përshtatshme për ${make} me çmimin më të mirë në Shqipëri. OEM dhe ekuivalente.`;
  } else if (category) {
    title = `${category} — Çmimi dhe Oferta | MjetMarket`;
    description = `Porosit ${category.toLowerCase()} cilësor për makinën tënde. Porosit direkt nga MjetMarket, në Shqipëri.`;
  } else if (quality) {
    title = `Pjesë Këmbimi ${qualityLabel[quality] ?? quality} | MjetMarket`;
    description = `Blen pjesë këmbimi ${(qualityLabel[quality] ?? quality).toLowerCase()} për makinën tënde. Çmime konkurruese, dërgesë në të gjithë Shqipërinë.`;
  }

  const canonical = category
    ? `${BASE}/pjese-kembimi?category=${encodeURIComponent(category)}`
    : `${BASE}/pjese-kembimi`;

  return {
    title,
    description,
    keywords: [
      "pjese kembimi makine", "auto parts shqiperi", "servis makine shqiperi",
      "spare parts shqiperi", "filtro vaji", "cubeta frenash", "amortizatore",
      ...(category ? [category.toLowerCase(), `${category.toLowerCase()} shqiperi`] : []),
      ...(make ? [`${make.toLowerCase()} pjese kembimi`, `${make.toLowerCase()} servis shqiperi`] : []),
    ],
    openGraph: {
      title,
      description,
      url: canonical,
      type: "website",
      siteName: "MjetMarket",
      locale: "sq_AL",
      images: [{ url: `${BASE}/hero.jpg`, width: 1200, height: 630, alt: title }],
    },
    alternates: { canonical },
  };
}

export const revalidate = 0;

export default async function PjeseKembimiPage({ searchParams }: PageProps) {
  const { category, quality } = await searchParams;
  const supabase = await createClient();

  const { data: productsData } = await supabase
    .from("products")
    .select("*")
    .eq("is_active", true)
    .order("created_at", { ascending: false });

  const products = productsData ?? [];

  // JSON-LD: BreadcrumbList
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Kreu", item: BASE },
      { "@type": "ListItem", position: 2, name: "Pjesë Këmbimi", item: `${BASE}/pjese-kembimi` },
      ...(category ? [{ "@type": "ListItem", position: 3, name: category, item: `${BASE}/pjese-kembimi?category=${encodeURIComponent(category)}` }] : []),
    ],
  };

  // JSON-LD: ItemList for products.
  // Google kërkon "offers", "review" ose "aggregateRating" te çdo Product, prandaj
  // produktet pa çmim nuk futen këtu. Sapo t'u vendoset çmimi, shtohen vetë.
  const pricedProducts = products.filter((p) => p.price_from || p.price_to);
  const productJsonLd = pricedProducts.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: category ? `${category} — MjetMarket` : "Pjesë Këmbimi — MjetMarket",
    url: `${BASE}/pjese-kembimi`,
    numberOfItems: Math.min(pricedProducts.length, 20),
    itemListElement: pricedProducts.slice(0, 20).map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Product",
        name: p.name,
        description: `${p.category}${p.oem_code ? ` — Kodi OEM: ${p.oem_code}` : ""}`,
        brand: p.compatible_makes?.length ? { "@type": "Brand", name: p.compatible_makes[0] } : undefined,
        offers: {
          "@type": "AggregateOffer",
          lowPrice: p.price_from || p.price_to,
          highPrice: p.price_to || p.price_from,
          priceCurrency: p.currency ?? "EUR",
          offerCount: 1,
          availability: "https://schema.org/InStock",
        },
      },
    })),
  } : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {productJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
        />
      )}

      <Suspense fallback={
        <PjeseKembimiClient
          categories={partCategories}
          products={[]}
          initialCategory={category}
          initialQuality={quality}
        />
      }>
        <PjeseKembimiClient
          categories={partCategories}
          products={products}
          initialCategory={category}
          initialQuality={quality}
        />
      </Suspense>
    </>
  );
}
