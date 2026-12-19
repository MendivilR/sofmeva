import { notFound } from "next/navigation";
import { z } from "zod";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { MessageActions } from "@/components/admin/MessageActions";
import { StatusBadge } from "@/components/admin/StatusBadge";

export default async function Message({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!z.guid().safeParse(id).success) notFound();
  const db = await createSupabaseServerClient();
  const { data } = await db.from("messages").select("id,name,email,company,inquiry_type,services,message,locale,status,email_sent,created_at").eq("id", id).maybeSingle().throwOnError();
  if (!data) notFound();
  const subject = encodeURIComponent("Re: your inquiry to Sofia Mendivil");
  return <>
    <h1>{data.name}</h1>
    <dl className="grid gap-3 break-words">
      {Object.entries(data).map(([name, value]) => <div key={name}>
        <dt className="font-bold capitalize">{name.replaceAll("_", " ")}</dt>
        <dd className="whitespace-pre-wrap wrap-anywhere">{name === "status" ? <StatusBadge status={data.status} /> :
          Array.isArray(value) ? value.join(", ") : String(value ?? "—")}</dd>
      </div>)}
    </dl>
    <a href={"mailto:" + data.email + "?subject=" + subject}>Reply by email</a>
    <MessageActions title={data.name} id={id} unread={data.status === "new"} />
  </>;
}
