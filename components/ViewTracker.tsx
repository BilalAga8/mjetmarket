"use client";

import { useEffect } from "react";
import { createClient } from "@/lib/supabase-browser";

export default function ViewTracker({ vehicleId }: Readonly<{ vehicleId: string }>) {
  useEffect(() => {
    const key = `viewed_${vehicleId}`;
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");

    // Kërkesa e Supabase niset vetëm kur pritet (await / then).
    const track = async () => {
      const { error } = await createClient()
        .from("vehicle_views")
        .insert({ vehicle_id: vehicleId });
      if (error) {
        sessionStorage.removeItem(key);
        console.warn("Shikimi nuk u ruajt:", error.message);
      }
    };
    void track();
  }, [vehicleId]);

  return null;
}
