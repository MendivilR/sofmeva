import { expect, it } from "vitest";
import { splitReels } from "../../lib/reels";

it.each([
  { marked: [], hero: [1, 2, 3], wall: [4, 5] },
  { marked: [5], hero: [5, 1, 2], wall: [3, 4] },
  { marked: [2, 4, 5], hero: [2, 4, 5], wall: [1, 3] },
  { marked: [2, 3, 4, 5], hero: [2, 3, 4], wall: [1, 5] },
  { marked: [2], hero: [2, 1], wall: [] },
  { marked: [], hero: [], wall: [] },
])("splits $marked into $hero and $wall", ({ marked, hero, wall }) => {
  const input = [...hero, ...wall].reverse().map(sort_order => ({
    sort_order, in_hero: (marked as number[]).includes(sort_order),
  }));
  const result = splitReels(input);
  expect(result.hero.map(r => r.sort_order)).toEqual(hero);
  expect(result.wall.map(r => r.sort_order)).toEqual(wall);
});
