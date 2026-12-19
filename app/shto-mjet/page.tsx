import type { Metadata } from "next";
import VehicleForm from "@/components/VehicleForm";

export const metadata: Metadata = {
  title: "Shto Njoftim Falas — Shit Makinën Tënde | MjetMarket",
  description:
    "Publiko falas njoftimin për makinën, motorin ose kamionin tënd. Plotëso të dhënat dhe fotot, pa pasur nevojë për llogari paraprakisht.",
  alternates: { canonical: "https://www.mjetmarket.com/shto-mjet" },
};

export default function ShtoMjetPublicPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-2xl mx-auto px-4 py-10">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Shto Mjet të Ri</h1>
          <p className="text-gray-500 text-sm mt-1">
            Plotëso të dhënat e mjetit dhe publikoje. Në fund vendos emailin që të mund ta menaxhosh njoftimin.
          </p>
        </div>
        <VehicleForm />
      </div>
    </div>
  );
}
