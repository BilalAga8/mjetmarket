import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ExamView from "@/components/akademia/ExamView";
import { getModule, MODULES } from "@/lib/akademia/kursi";

export const metadata: Metadata = { title: "Provimi i modulit" };

export default async function ProvimPage({ params }: { params: Promise<{ modul: string }> }) {
  const m = getModule((await params).modul);
  if (!m) notFound();
  const next = MODULES[MODULES.indexOf(m) + 1];
  return <ExamView id={m.id} title={m.t} pool={m.lessons.flatMap((l) => l.quiz)} next={next ? { id: next.id, t: next.t } : null} all={MODULES.map((x) => x.id)} />;
}
