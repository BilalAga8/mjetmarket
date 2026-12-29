import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ModuleView from "@/components/akademia/ModuleView";
import { getModule, models, MODULES, outline } from "@/lib/akademia/kursi";

type Props = { params: Promise<{ modul: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const m = getModule((await params).modul);
  return m ? { title: `${m.t}: kursi i mekanikut`, description: m.d } : {};
}

export default async function ModulPage({ params }: Props) {
  const { modul } = await params;
  const i = MODULES.findIndex((m) => m.id === modul);
  if (i < 0) notFound();
  return <ModuleView module={outline()[i]} n={i + 1} total={MODULES.length} models={models(MODULES[i])} />;
}
