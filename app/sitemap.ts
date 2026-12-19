import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/queries";
import { alternates } from "@/lib/seo";

function entries(path: string, updatedAt?: string): MetadataRoute.Sitemap {
  const { en, es } = alternates("en", path).languages;
  return [en, es].map((url) => ({
    url,
    alternates: { languages: { en, es } },
    ...(updatedAt ? { lastModified: updatedAt } : {}),
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = [...entries("/"), ...entries("/work")];
  let projects;
  try {
    projects = await getProjects();
  } catch (error) {
    console.error("Could not load sitemap projects", error);
    return pages;
  }
  return pages.concat(projects.flatMap(({ slug, updated_at }) => entries("/work/" + slug, updated_at)));
}
