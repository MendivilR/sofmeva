export function StatusBadge({ published }: { published: boolean }) {
  return <span className={"rounded-full px-3 py-1 text-sm " + (published ? "bg-lime" : "bg-cream")}>
    {published ? "Published" : "Draft"}
  </span>;
}
