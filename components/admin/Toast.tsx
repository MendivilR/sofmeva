"use client";
import { useState, useEffect, useTransition } from "react";
import { failure, type Result } from "@/lib/admin/project";

export function Toast({ message }: { message: string }) {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 4000);
    return () => clearTimeout(timer);
  }, []);
  return <div aria-live="polite" className="fixed bottom-6 right-6 z-50 rounded-xl bg-ink text-white">
    {visible && <p className="px-6 py-3">{message}</p>}
  </div>;
}

export function useSave() {
  const [pending, start] = useTransition();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState({ key: 0, message: "" });
  function save(action: () => Promise<Result>, done?: (id?: string) => void) {
    start(async () => {
      const result: Result = await action().catch(() => ({ ok: false as const, message: failure }));
      setErrors(result.ok ? {} : result.fieldErrors ?? {});
      setNotice(old => ({ key: old.key + 1, message: result.ok ? "Saved" : result.message ?? failure }));
      if (result.ok) done?.(result.id);
    });
  }
  return { pending, errors, save, toast: notice.message && <Toast key={notice.key} message={notice.message} /> };
}
