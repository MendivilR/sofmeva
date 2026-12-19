"use client";
import messages from "@/messages/en.json";
import { useId, type ReactNode } from "react";
import { DndContext, closestCenter } from "@dnd-kit/core";
import { SortableContext, arrayMove, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable";

function Row({ id, title, children }: { title: string; id: string; children: ReactNode }) {
  const { setNodeRef, transform, attributes, listeners } = useSortable({ id });
  return <li ref={setNodeRef} className="space-y-3 rounded-xl border border-ink/20 bg-white p-4"
    style={{ transform: transform ? `translate3d(${transform.x}px, ${transform.y}px, 0)` : undefined }}>
    <button type="button" aria-label={messages.admin.drag.replace("{title}", () => title)} className="touch-none cursor-grab" {...attributes} {...listeners}>Drag</button>
    {children}
  </li>;
}

export function SortableList<T>({ items, getTitle, getId, renderItem, onReorder }: {
  items: T[]; getTitle: (item: T) => string; getId: (item: T) => string; renderItem: (item: T) => ReactNode; onReorder: (ids: string[]) => void;
}) {
  const ids = items.map(getId);
  const id = useId();
  function move(from: number, to: number) {
    if (from !== to && from >= 0 && to >= 0 && to < ids.length) onReorder(arrayMove(ids, from, to));
  }
  return <DndContext id={id} collisionDetection={closestCenter} onDragEnd={({ active, over }) => {
    if (over) move(ids.indexOf(String(active.id)), ids.indexOf(String(over.id)));
  }}>
    <SortableContext items={ids} strategy={verticalListSortingStrategy}>
      <ol className="space-y-4">{items.map((item, i) => <Row key={ids[i]} id={ids[i]} title={getTitle(item)}>
        <button type="button" aria-label={messages.admin.up.replace("{title}", () => getTitle(item))} disabled={!i} onClick={() => move(i, i - 1)}>Move up</button>
        <button type="button" aria-label={messages.admin.down.replace("{title}", () => getTitle(item))} disabled={i === ids.length - 1} onClick={() => move(i, i + 1)}>Move down</button>
        {renderItem(item)}
      </Row>)}</ol>
    </SortableContext>
  </DndContext>;
}
