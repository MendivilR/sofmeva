import "server-only";
import { FEATURED_LIMIT, selectFeatured } from "./featured";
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

let warned = false;

/** True when the public Supabase env vars are present. Without them (e.g. CI builds), reads return empty data. */
export function isSupabaseConfigured(): boolean {
  const configured = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
  if (!configured && !warned && process.env.VERCEL_ENV === "production") {
    warned = true;
    console.warn("[sofmeva] Supabase env vars are missing in production: the site renders without content.");
  }
  return configured;
}

function unwrap<T>(result: { data: T | null; error: { message: string } | null }, what: string): T {
  if (result.error) throw new Error(`Failed to load ${what}: ${result.error.message}`);
  return result.data as T;
}

export async function getSettings(): Promise<SiteSettings | null> {
  if (!isSupabaseConfigured()) return null;
  const supabase = createSupabasePublicClient();
  return unwrap(await supabase.from("site_settings").select("*").eq("id", 1).maybeSingle(), "settings");
}

export async function getStats(): Promise<Stat[]> {
  if (!isSupabaseConfigured()) return [];
  const supabase = createSupabasePublicClient();
  return unwrap(await supabase.from("stats").select("*").order("sort_order"), "stats");
}

export async function getServices(): Promise<Service[]> {
  if (!isSupabaseConfigured()) return [];
  const supabase = createSupabasePublicClient();
  return unwrap(await supabase.from("services").select("*").order("sort_order"), "services");
}

export async function getCategories(): Promise<Category[]> {
  if (!isSupabaseConfigured()) return [];
  const supabase = createSupabasePublicClient();
  return unwrap(await supabase.from("categories").select("*").order("sort_order"), "categories");
}

export async function getFeaturedProjects(limit = FEATURED_LIMIT): Promise<ProjectWithCategory[]> {
  if (!isSupabaseConfigured()) return [];
  const supabase = createSupabasePublicClient();
  const result = await supabase
    .from("projects")
    .select(PROJECT_WITH_CATEGORY)
    .eq("published", true)
    .eq("featured", true)
    .order("sort_order")
    .limit(limit);
  return selectFeatured(unwrap(result, "featured projects") as ProjectWithCategory[], limit);
}

export async function getProjects(categorySlug?: string): Promise<ProjectWithCategory[]> {
  if (!isSupabaseConfigured()) return [];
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
  if (!isSupabaseConfigured()) return null;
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
  if (!isSupabaseConfigured()) return [];
  const supabase = createSupabasePublicClient();
  return unwrap(await supabase.from("testimonials").select("*").order("sort_order"), "testimonials");
}

export async function getLogos(): Promise<BrandLogo[]> {
  if (!isSupabaseConfigured()) return [];
  const supabase = createSupabasePublicClient();
  return unwrap(await supabase.from("brand_logos").select("*").order("sort_order"), "logos");
}

export type Reel = Tables<"reels">;

export async function getReels(): Promise<Reel[]> {
  if (!isSupabaseConfigured()) return [];
  const supabase = createSupabasePublicClient();
  const result = await supabase.from("reels").select("*").eq("published", true)
    .order("sort_order").order("id");
  return unwrap(result, "reels");
}

export type AboutPhoto = Tables<"about_photos">;

export async function getAboutPhotos(): Promise<AboutPhoto[]> {
  if (!isSupabaseConfigured()) return [];
  const supabase = createSupabasePublicClient();
  const result = await supabase.from("about_photos").select("*").eq("published", true)
    .order("sort_order").order("id").limit(3);
  return unwrap(result, "about_photos");
}
