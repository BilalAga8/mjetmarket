"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase-browser";

const supabase = createClient();

type Subscriber = { id: string; email: string; created_at: string };

export default function AdminNewsletter() {
  const [rows, setRows] = useState<Subscriber[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    supabase
      .from("newsletter_subscribers")
      .select("id, email, created_at")
      .order("created_at", { ascending: false })
      .then(({ data, error }) => { if (error) setFailed(true); else setRows(data); });
  }, []);

  async function remove(row: Subscriber) {
    if (!window.confirm(`Ta fshij ${row.email} nga lista?`)) return;
    const { error } = await supabase.from("newsletter_subscribers").delete().eq("id", row.id);
    if (!error) setRows((prev) => prev?.filter((r) => r.id !== row.id) ?? null);
  }

  async function copy() {
    await navigator.clipboard.writeText((rows ?? []).map((r) => r.email).join(", "));
    setCopied(true);
  }

  return (
    <div className="p-4 sm:p-6 text-white">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl font-extrabold">Newsletter</h1>
          <p className="text-gray-400 text-sm">{rows ? `${rows.length} të regjistruar` : ""}</p>
        </div>
        {!!rows?.length && (
          <button onClick={copy} className="bg-green-600 hover:bg-green-700 text-sm font-semibold px-4 py-2.5 rounded-xl">
            {copied ? "U kopjuan" : "Kopjo të gjithë"}
          </button>
        )}
      </div>
      <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden divide-y divide-gray-800">
        {failed && <p className="py-16 text-center text-red-400 text-sm">Lista nuk u hap. Kontrollo që skedari v15 është ekzekutuar në Supabase.</p>}
        {!failed && !rows && <p className="py-16 text-center text-gray-400 text-sm">Duke u hapur...</p>}
        {rows?.length === 0 && <p className="py-16 text-center text-gray-400 text-sm">Asnjë i regjistruar ende.</p>}
        {rows?.map((r) => (
          <div key={r.id} className="flex items-center gap-3 px-5 py-3">
            <span className="flex-1 min-w-0 truncate text-sm">{r.email}</span>
            <span className="text-xs text-gray-400">{new Date(r.created_at).toLocaleDateString("sq-AL")}</span>
            <button onClick={() => remove(r)} className="text-xs text-red-400 hover:text-red-300 px-2 py-2">Fshi</button>
          </div>
        ))}
      </div>
    </div>
  );
}
