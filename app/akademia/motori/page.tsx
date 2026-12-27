import type { Metadata } from "next";
import EngineLesson from "@/components/akademia/EngineLesson";

export const metadata: Metadata = {
  title: "Si punon motori dizel, në 3D",
  description: "Motor dizel 3D i prerë: rrotulloje, hape dhe prek pjesët. Mëso çfarë të kontrollosh te motori kur blen makinë të përdorur.",
  alternates: { canonical: "https://www.mjetmarket.com/akademia/motori" },
};

export default function MotoriPage() {
  return <EngineLesson />;
}
