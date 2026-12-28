import type { Metadata } from "next";
import DashLesson from "@/components/akademia/DashLesson";

export const metadata: Metadata = {
  title: "Dritat e kroskotit dhe çfarë do të thonë, në 3D",
  description: "Çfarë do të thotë çdo dritë e kroskotit, si lexohen kodet e gabimeve dhe si fshihet një defekt para shitjes së makinës.",
  alternates: { canonical: "https://www.mjetmarket.com/akademia/kroskoti" },
};

export default function KroskotiPage() {
  return <DashLesson />;
}
