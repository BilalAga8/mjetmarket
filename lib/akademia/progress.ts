"use client";

import { useCallback, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase-browser";

export const PASS = 80;
/** d: mësimet e kryera, p: rezultati më i mirë i çdo provimi në %, c: data e përfundimit, a: kur e pranoi që kursi është teorik */
export type Progress = { d: string[]; p: Record<string, number>; c?: string; a?: string };
const EMPTY: Progress = { d: [], p: {} };

const read = (raw: unknown): Progress => {
  const v = raw as Partial<Progress> | undefined;
  return { d: Array.isArray(v?.d) ? v.d : [], p: v?.p && typeof v.p === "object" ? v.p : {}, c: v?.c, a: v?.a };
};

/** Progresi ruhet te llogaria, ndaj nxënësi e gjen edhe në një telefon tjetër. */
export function useProgress() {
  const [progress, setProgress] = useState<Progress>(EMPTY);
  const [name, setName] = useState("");
  const [status, setStatus] = useState<"load" | "in" | "out">("load");

  useEffect(() => {
    let on = true;
    createClient().auth.getUser().then(({ data: { user } }) => {
      if (!on) return;
      if (user) {
        setProgress(read(user.user_metadata?.akademia));
        setName([user.user_metadata?.emri, user.user_metadata?.mbiemri].filter(Boolean).join(" "));
      }
      setStatus(user ? "in" : "out");
    }, () => on && setStatus("out"));
    return () => { on = false; };
  }, []);

  const save = useCallback(async (change: (p: Progress) => Progress): Promise<boolean> => {
    const { auth } = createClient();
    // Merret gjendja e fundit, që një pajisje tjetër të mos humbasë progresin
    const { data: { user } } = await auth.getUser();
    if (!user) return false;
    const next = change(read(user.user_metadata?.akademia));
    const { error } = await auth.updateUser({ data: { akademia: next } });
    if (!error) setProgress(next);
    return !error;
  }, []);

  return { progress, name, status, save };
}
