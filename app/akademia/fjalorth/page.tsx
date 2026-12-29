import type { Metadata } from "next";
import GlossaryView from "@/components/akademia/GlossaryView";

export const metadata: Metadata = { title: "Fjalorthi i mekanikut, shqip dhe anglisht" };

export default function FjalorthPage() {
  return <GlossaryView />;
}
