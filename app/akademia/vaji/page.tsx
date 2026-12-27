import type { Metadata } from "next";
import FluidLesson from "@/components/akademia/FluidLesson";

export const metadata: Metadata = {
  title: "Vaji dhe ftohja e motorit, në 3D",
  description: "Shiko si qarkullon vaji dhe lëngu ftohës në motor, çfarë ndodh kur mbarojnë dhe çfarë të kontrollosh kur blen makinë të përdorur.",
  alternates: { canonical: "https://www.mjetmarket.com/akademia/vaji" },
};

export default function VajiPage() {
  return <FluidLesson />;
}
