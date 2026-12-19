import Link from "next/link";
import type { Tables } from "@/lib/supabase/types";
import { StatusBadge } from "./StatusBadge";

type Summary = Pick<Tables<"messages">, "id" | "name" | "email" | "inquiry_type" | "created_at" | "status">;

export function MessageList({ messages }: { messages: Summary[] }) {
  if (!messages.length) return <p>No messages.</p>;
  return <ul className="divide-y divide-ink/20">
    {messages.map(m => <li key={m.id}>
      <Link href={"/admin/messages/" + m.id} prefetch={false}
        className="flex flex-wrap items-center gap-4 py-4 break-all">
        <strong>{m.name}</strong><span>{m.email}</span><span>{m.inquiry_type}</span>
        <time dateTime={m.created_at}>{m.created_at.slice(0, 10)}</time>
        <StatusBadge status={m.status} />
      </Link>
    </li>)}
  </ul>;
}
