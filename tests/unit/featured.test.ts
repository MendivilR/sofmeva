import { describe, expect, it } from "vitest";
import { selectFeatured } from "@/lib/featured";

const project = (id: number, overrides: Partial<{ published: boolean; featured: boolean; sort_order: number }> = {}) => ({
  id,
  published: true,
  featured: true,
  sort_order: id,
  ...overrides,
});

describe("selectFeatured", () => {
  it("returns the first 6 of 8 published featured projects by sort_order", () => {
    const projects = [8, 3, 1, 6, 2, 7, 5, 4].map((n) => project(n));
    expect(selectFeatured(projects).map((p) => p.id)).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it("skips unpublished and non-featured projects", () => {
    const projects = [project(1, { published: false }), project(2, { featured: false }), project(3)];
    expect(selectFeatured(projects).map((p) => p.id)).toEqual([3]);
  });

  it("does not mutate the input", () => {
    const projects = [project(2), project(1)];
    selectFeatured(projects);
    expect(projects.map((p) => p.id)).toEqual([2, 1]);
  });
});
