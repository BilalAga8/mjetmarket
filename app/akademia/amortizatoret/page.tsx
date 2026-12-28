import type { Metadata } from "next";
import RideLesson from "@/components/akademia/RideLesson";

export const metadata: Metadata = {
  title: "Si punojnë amortizatorët dhe gomat, në 3D",
  description: "Kalo mbi gropë, ndrysho presionin dhe thellësinë e gomës dhe mëso si t'i lexosh gomat para se të blesh makinë.",
  alternates: { canonical: "https://www.mjetmarket.com/akademia/amortizatoret" },
};

export default function AmortizatoretPage() {
  return <RideLesson />;
}
