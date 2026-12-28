import type { Metadata } from "next";
import InspectLesson from "@/components/akademia/InspectLesson";

export const metadata: Metadata = {
  title: "Lista e kontrollit para se të blesh makinë",
  description: "Kontrollo tre makina në 3D, gjej defektet e fshehura dhe merr listën e plotë për kur shkon te shitësi.",
  alternates: { canonical: "https://www.mjetmarket.com/akademia/kontrolli" },
};

export default function KontrolliPage() {
  return <InspectLesson />;
}
