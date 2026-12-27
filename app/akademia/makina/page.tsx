import type { Metadata } from "next";
import CarLesson from "@/components/akademia/CarLesson";

export const metadata: Metadata = {
  title: "Njihu me makinën: pjesët kryesore, në 3D",
  description: "Makinë 3D që e sheh nga brenda: motori, kambio, frenat, bateria dhe pjesët e tjera. Mëso çfarë të kontrollosh kur blen makinë të përdorur.",
  alternates: { canonical: "https://www.mjetmarket.com/akademia/makina" },
};

export default function MakinaPage() {
  return <CarLesson />;
}
