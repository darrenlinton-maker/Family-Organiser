"use client";

import { useState, useEffect, useCallback } from "react";
import { supabase } from "./supabase";

// ─── Generic realtime hook ──────────────────────
// Note: We use `as any` casts because Supabase's typed client
// cannot infer row types from a runtime table name string.
// Type safety is maintained at the consumer level via the <T> generic.

export function useRealtimeTable<T extends { id: string }>(
  table: string,
  familyId: string = "default"
) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    const { data: rows, error } = await (supabase
      .from(table) as any)
      .select("*")
      .eq("family_id", familyId)
      .order("created_at", { ascending: true });

    if (!error && rows) setData(rows as T[]);
    setLoading(false);
  }, [table, familyId]);

  useEffect(() => {
    fetchData();

    const channel = supabase
      .channel(`${table}-realtime`)
      .on(
        "postgres_changes" as any,
        { event: "*", schema: "public", table },
        () => fetchData()
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [table, fetchData]);

  const insert = useCallback(
    async (row: Partial<T>) => {
      const { error } = await (supabase
        .from(table) as any)
        .insert({ ...row, family_id: familyId });
      if (!error) fetchData();
      return !error;
    },
    [table, familyId, fetchData]
  );

  const update = useCallback(
    async (id: string, updates: Partial<T>) => {
      const { error } = await (supabase
        .from(table) as any)
        .update(updates)
        .eq("id", id);
      if (!error) fetchData();
      return !error;
    },
    [table, fetchData]
  );

  const remove = useCallback(
    async (id: string) => {
      const { error } = await (supabase
        .from(table) as any)
        .delete()
        .eq("id", id);
      if (!error) fetchData();
      return !error;
    },
    [table, fetchData]
  );

  return { data, loading, insert, update, remove, refetch: fetchData };
}
