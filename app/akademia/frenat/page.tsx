import type { Metadata } from "next";
import BrakeLesson from "@/components/akademia/BrakeLesson";

export const metadata: Metadata = {
  title: "Si punojnë frenat, në 3D",
  description: "Freno me 50, 90 ose 130 km/h dhe shiko sa metra duhen për të ndaluar. Mëso shenjat e frenave të konsumuara para se të blesh makinë.",
  alternates: { canonical: "https://www.mjetmarket.com/akademia/frenat" },
};

export default function FrenatPage() {
  return <BrakeLesson />;
}
