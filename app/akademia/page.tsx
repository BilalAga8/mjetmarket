import type { Metadata } from "next";
import { outline } from "@/lib/akademia/kursi";
import AkademiaHome from "@/components/akademia/AkademiaHome";

export const metadata: Metadata = {
  title: "Akademia: kurs mekanike për makina",
  description: "Kurs mekanike në shqip: motori, elektriku, frenat, kambio, hibridet dhe diagnostikimi. Riparime hap pas hapi, provime dhe modele 3D.",
  alternates: { canonical: "https://www.mjetmarket.com/akademia" },
};

export default function AkademiaPage() {
  return <AkademiaHome modules={outline()} />;
}
