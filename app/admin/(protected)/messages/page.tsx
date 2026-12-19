import Link from "next/link";
import { MessageList } from "@/components/admin/MessageList";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const statuses = ["new", "read", "replied", "archived"];
const types = ["project", "job", "other"];

export default async function Messages({ searchParams }: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const status = statuses.find(s => s === params.status);
  const type = types.find(t => t === params.type);
  const db = await createSupabaseServerClient();
  const query = db.from("messages").select("id,name,email,inquiry_type,status,created_at");
  if (status) query.eq("status", status);
  if (type) query.eq("inquiry_type", type);
  const { data } = await query.order("created_at", { ascending: false }).throwOnError();

  function filters(name: "status" | "type", options: string[]) {
    return <nav aria-label={"Filter by " + name} className="flex flex-wrap gap-3">
      <strong className="capitalize">{name}</strong>
      {["", ...options].map(option => {
        const search = new URLSearchParams();
        if (status) search.set("status", status);
        if (type) search.set("type", type);
        if (option) search.set(name, option);
        else search.delete(name);
        return <Link key={option} href={"/admin/messages?" + search.toString()}
          aria-current={(search.get(name) ?? "") === ((name === "status" ? status : type) ?? "") ? "page" : undefined}
          className="capitalize aria-[current=page]:bg-lime">{option || "All"}</Link>;
      })}
    </nav>;
  }
  return <>
    <h1>Messages</h1>
    {filters("status", statuses)}
    {filters("type", types)}
    <MessageList messages={data} />
  </>;
}
