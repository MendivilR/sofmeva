"use client";

import { createContext, useContext, useEffect, useEffectEvent, useRef, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { changeMessage } from "@/lib/actions/content";
import { ConfirmDialog } from "./ConfirmDialog";
import { useSave } from "./Toast";

const Context = createContext<ReturnType<typeof useSave> | null>(null);

export function MessageProvider({ children }: { children: ReactNode }) {
  const state = useSave();
  return <Context.Provider value={state}>{children}{state.toast}</Context.Provider>;
}

export function MessageActions({ id, title, unread }: { title: string; id: string; unread: boolean }) {
  const router = useRouter();
  const state = useContext(Context);
  const opened = useRef("");
  const read = useEffectEvent(() => state?.save(() => changeMessage(id, "read"), undefined, true));
  useEffect(() => {
    if (unread && opened.current !== id) {
      opened.current = id;
      read();
    }
  }, [id, unread]);
  if (!state) throw Error("Missing MessageProvider");
  const { pending, save } = state;
  return <fieldset disabled={pending} className="flex flex-wrap gap-3">
    <button onClick={() => save(() => changeMessage(id, "replied"))}>Mark replied</button>
    <button onClick={() => save(() => changeMessage(id, "archived"))}>Archive</button>
    <ConfirmDialog rowTitle={title} title="Delete this message?" confirm={() =>
      save(() => changeMessage(id, "delete"), () => router.replace("/admin/messages"))} />
  </fieldset>;
}
