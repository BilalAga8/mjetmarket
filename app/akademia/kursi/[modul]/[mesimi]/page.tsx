import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LessonView from "@/components/akademia/LessonView";
import { both, getModule, models, MODULES, moduleTitle, title } from "@/lib/akademia/kursi";

type Props = { params: Promise<{ modul: string; mesimi: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { modul, mesimi } = await params;
  const l = getModule(modul)?.lessons.find((x) => x.id === mesimi);
  return l ? { title: `${l.t}: kursi i mekanikut`, description: l.goal } : {};
}

export default async function MesimiPage({ params }: Props) {
  const { modul, mesimi } = await params;
  const m = getModule(modul);
  const i = m ? m.lessons.findIndex((l) => l.id === mesimi) : -1;
  if (!m || i < 0) notFound();
  const next = m.lessons[i + 1];
  return (
    <LessonView
      key={mesimi} lesson={both(m.lessons[i])} n={i + 1} total={m.lessons.length}
      module={{ id: m.id, t: moduleTitle(m), n: MODULES.indexOf(m) + 1, models: models(m) }}
      next={next ? { id: next.id, t: title(next) } : null}
    />
  );
}
