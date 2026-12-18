export const FEATURED_LIMIT = 6;

type FeaturedCandidate = { published: boolean; featured: boolean; sort_order: number };

/** Home "Featured work": published + featured projects, by sort_order, at most `limit` (§8.1 row 8). */
export function selectFeatured<T extends FeaturedCandidate>(projects: readonly T[], limit = FEATURED_LIMIT): T[] {
  return projects
    .filter((p) => p.published && p.featured)
    .toSorted((a, b) => a.sort_order - b.sort_order)
    .slice(0, limit);
}
