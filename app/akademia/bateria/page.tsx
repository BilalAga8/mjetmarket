import type { Metadata } from "next";
import ElectricLesson from "@/components/akademia/ElectricLesson";

export const metadata: Metadata = {
  title: "Bateria dhe ndezja, në 3D",
  description: "Pse nuk ndizet makina? Kthe çelësin në modelin 3D, provo bateri të dobët, alternator ose motorino të prishur, dhe mëso si të përdorësh kabllot.",
  alternates: { canonical: "https://www.mjetmarket.com/akademia/bateria" },
};

export default function BateriaPage() {
  return <ElectricLesson />;
}
