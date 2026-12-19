export function splitReels<T extends { in_hero: boolean; sort_order: number }>(reels: readonly T[]) {
  const ordered = reels.toSorted((a, b) => a.sort_order - b.sort_order);
  const hero = [...ordered.filter(r => r.in_hero), ...ordered.filter(r => !r.in_hero)].slice(0, 3);
  return { hero, wall: ordered.filter(r => !hero.includes(r)) };
}
