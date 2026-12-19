import Link from "next/link";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { MessageList } from "@/components/admin/MessageList";

export default async function Dashboard() {
  const db = await createSupabaseServerClient();
  const projects = (published: boolean) => db.from("projects").select("id", { count: "exact", head: true })
    .eq("published", published).throwOnError();
  const [messages, live, drafts] = await Promise.all([
    db.from("messages").select("id,name,email,inquiry_type,status,created_at", { count: "exact" })
      .eq("status", "new").order("created_at", { ascending: false }).limit(5).throwOnError(),
    projects(true), projects(false),
  ]);
  return <>
    <h1>Dashboard</h1>
    <Link href="/admin/projects">Projects · {live.count} published · {drafts.count} drafts</Link>
    <h2><Link href="/admin/messages?status=new">New messages ({messages.count})</Link></h2>
    <MessageList messages={messages.data} />
  </>;
}
