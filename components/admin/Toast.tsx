"use client";
import { useState, useEffect, useTransition } from "react";
import { failure, type Result } from "@/lib/admin/project";

export function Toast({ message }: { message: string }) {
  return <div role="status" aria-live="polite"
    className={message ? "fixed bottom-6 right-6 z-50 rounded-xl bg-ink px-6 py-3 text-cream" : "sr-only"}>
    {message}
  </div>;
}

export function useSave() {
  const [pending, start] = useTransition();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState({ id: 0, message: "" });
  useEffect(() => {
    if (!notice.message) return;
    const timer = setTimeout(() => {
      setNotice(current => current.id === notice.id ? { ...current, message: "" } : current);
    }, 4000);
    return () => clearTimeout(timer);
  }, [notice.id, notice.message]);
  function save(action: () => Promise<Result>, done?: (id?: string) => void) {
    start(async () => {
      const result: Result = await action().catch(() => ({ ok: false as const, message: failure }));
      setErrors(result.ok ? {} : result.fieldErrors ?? {});
      setNotice(old => ({ id: old.id + 1, message: result.ok ? "Saved" : result.message ?? failure }));
      if (result.ok) done?.(result.id);
    });
  }
  return { pending, errors, save, toast: <Toast message={notice.message} /> };
}
