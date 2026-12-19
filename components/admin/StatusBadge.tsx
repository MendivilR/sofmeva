export function StatusBadge({ published, status }: { published?: boolean; status?: string }) {
  return <span className={"rounded-full px-3 py-1 text-sm " + (published ? "bg-lime" : "bg-cream")}>
    {status ?? (published ? "Published" : "Draft")}
  </span>;
}
