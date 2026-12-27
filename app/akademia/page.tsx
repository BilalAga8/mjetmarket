import type { Metadata } from "next";
import AkademiaHome from "@/components/akademia/AkademiaHome";

export const metadata: Metadata = {
  title: "Akademia: kupto makinën para se ta blesh",
  description: "Mëso si punon makina me modele 3D, në shqip dhe anglisht. Fillo falas me motorin.",
  alternates: { canonical: "https://www.mjetmarket.com/akademia" },
};

export default function AkademiaPage() {
  return <AkademiaHome />;
}
