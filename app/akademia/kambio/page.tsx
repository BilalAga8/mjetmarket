import type { Metadata } from "next";
import GearLesson from "@/components/akademia/GearLesson";

export const metadata: Metadata = {
  title: "Kambio dhe friksioni, në 3D",
  description: "Ndërro marshet në një kambio 3D, shiko si punon friksioni dhe mëso si ta provosh para se të blesh makinë të përdorur.",
  alternates: { canonical: "https://www.mjetmarket.com/akademia/kambio" },
};

export default function KambioPage() {
  return <GearLesson />;
}
