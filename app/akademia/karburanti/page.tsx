import type { Metadata } from "next";
import FuelLesson from "@/components/akademia/FuelLesson";

export const metadata: Metadata = {
  title: "Karburanti dhe turboja, në 3D",
  description: "Si shkon nafta nga serbatori te injektori dhe si punon turboja. Provo defektet dhe mëso çfarë të kontrollosh te një dizel i përdorur.",
  alternates: { canonical: "https://www.mjetmarket.com/akademia/karburanti" },
};

export default function KarburantiPage() {
  return <FuelLesson />;
}
