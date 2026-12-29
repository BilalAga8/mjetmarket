import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ExamView from "@/components/akademia/ExamView";
import { both, getModule, MODULES, moduleTitle } from "@/lib/akademia/kursi";

export const metadata: Metadata = { title: "Provimi i modulit" };

export default async function ProvimPage({ params }: { params: Promise<{ modul: string }> }) {
  const m = getModule((await params).modul);
  if (!m) notFound();
  const next = MODULES[MODULES.indexOf(m) + 1];
  return <ExamView id={m.id} title={moduleTitle(m)} pool={m.lessons.map(both).flatMap((l) => l.sq.quiz.map((q, i) => ({ sq: q, en: l.en.quiz[i] })))} next={next ? { id: next.id, t: moduleTitle(next) } : null} all={MODULES.map((x) => x.id)} />;
}
