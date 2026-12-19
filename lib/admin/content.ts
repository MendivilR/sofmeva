export const collections = ["services", "stats", "testimonials", "brand_logos", "categories", "reels", "about_photos"] as const;
export type Collection = typeof collections[number];
export type Row = Record<string, string | number | boolean | string[] | null>;
export const folders = {
  services: "site/services", testimonials: "testimonials", brand_logos: "logos",
  reels: "site/reels", about_photos: "site/about-photos", site_settings: "site",
};
