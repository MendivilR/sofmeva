import "server-only";
import { createSupabasePublicClient } from "./supabase/server";
import type { Tables } from "./supabase/types";

export type SiteSettings = Tables<"site_settings">;
export type Stat = Tables<"stats">;
export type Service = Tables<"services">;
export type Category = Tables<"categories">;
export type Project = Tables<"projects">;
export type ProjectMedia = Tables<"project_media">;
export type Testimonial = Tables<"testimonials">;
export type BrandLogo = Tables<"brand_logos">;
export type ProjectWithCategory = Project & { category: Pick<Category, "slug" | "name_en" | "name_es"> | null };
export type ProjectDetail = ProjectWithCategory & { media: ProjectMedia[] };

const PROJECT_WITH_CATEGORY = "*, category:categories(slug, name_en, name_es)" as const;

function unwrap<T>(result: { data: T | null; error: { message: string } | null }, what: string): T {
  if (result.error) throw new Error(`Failed to load ${what}: ${result.error.message}`);
  return result.data as T;
}

export async function getSettings(): Promise<SiteSettings | null> {
  const supabase = createSupabasePublicClient();
  return unwrap(await supabase.from("site_settings").select("*").eq("id", 1).maybeSingle(), "settings");
}

export async function getStats(): Promise<Stat[]> {
  const supabase = createSupabasePublicClient();
  return unwrap(await supabase.from("stats").select("*").order("sort_order"), "stats");
}

export async function getServices(): Promise<Service[]> {
  const supabase = createSupabasePublicClient();
  return unwrap(await supabase.from("services").select("*").order("sort_order"), "services");
}

export async function getCategories(): Promise<Category[]> {
  const supabase = createSupabasePublicClient();
  return unwrap(await supabase.from("categories").select("*").order("sort_order"), "categories");
}

export async function getFeaturedProjects(limit = 6): Promise<ProjectWithCategory[]> {
  const supabase = createSupabasePublicClient();
  const result = await supabase
    .from("projects")
    .select(PROJECT_WITH_CATEGORY)
    .eq("published", true)
    .eq("featured", true)
    .order("sort_order")
    .limit(limit);
  return unwrap(result, "featured projects") as ProjectWithCategory[];
}

export async function getProjects(categorySlug?: string): Promise<ProjectWithCategory[]> {
  const supabase = createSupabasePublicClient();
  let query = supabase
    .from("projects")
    .select(categorySlug ? "*, category:categories!inner(slug, name_en, name_es)" : PROJECT_WITH_CATEGORY)
    .eq("published", true)
    .order("sort_order");
  if (categorySlug) query = query.eq("category.slug", categorySlug);
  return unwrap(await query, "projects") as ProjectWithCategory[];
}

export async function getProjectBySlug(slug: string): Promise<ProjectDetail | null> {
  const supabase = createSupabasePublicClient();
  const result = await supabase
    .from("projects")
    .select(`${PROJECT_WITH_CATEGORY}, media:project_media(*)`)
    .eq("slug", slug)
    .eq("published", true)
    .order("sort_order", { referencedTable: "project_media" })
    .maybeSingle();
  return unwrap(result, "project") as ProjectDetail | null;
}

export async function getTestimonials(): Promise<Testimonial[]> {
  const supabase = createSupabasePublicClient();
  return unwrap(await supabase.from("testimonials").select("*").order("sort_order"), "testimonials");
}

export async function getLogos(): Promise<BrandLogo[]> {
  const supabase = createSupabasePublicClient();
  return unwrap(await supabase.from("brand_logos").select("*").order("sort_order"), "logos");
}
