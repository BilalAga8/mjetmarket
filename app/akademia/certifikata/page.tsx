import type { Metadata } from "next";
import CertificateView from "@/components/akademia/CertificateView";
import { MODULES } from "@/lib/akademia/kursi";

export const metadata: Metadata = { title: "Certifikata e kursit" };

export default function CertifikataPage() {
  return <CertificateView modules={MODULES.map(({ id, t }) => ({ id, t }))} />;
}
