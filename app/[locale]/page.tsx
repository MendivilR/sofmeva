import { connection } from "next/server";
import { splitReels } from "@/lib/reels";
import { ReelsWall } from "@/components/sections/ReelsWall";
import { setRequestLocale } from "next-intl/server";
import { About } from "@/components/sections/About";
import { ContactSection } from "@/components/sections/ContactSection";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { Hero } from "@/components/sections/Hero";
import { LogoStrip } from "@/components/sections/LogoStrip";
import { ServicesList } from "@/components/sections/ServicesList";
import { ServicesMarquee } from "@/components/sections/ServicesMarquee";
import { StatsBand } from "@/components/sections/StatsBand";
import { Testimonials } from "@/components/sections/Testimonials";
import { mediaUrl, PLACEHOLDERS } from "@/lib/media";
import { getAboutPhotos, getReels, getFeaturedProjects, getLogos, getServices, getSettings, getStats, getTestimonials } from "@/lib/queries";

export const revalidate = 3600;

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  // Playwright updates site_settings after the production build.
  if (process.env.SUPABASE_TEST_URL) await connection();

  const [settings, stats, logos, services, featured, testimonials, reels, photos] = await Promise.all([
    getSettings(),
    getStats(),
    getLogos(),
    getServices(),
    getFeaturedProjects(),
    getTestimonials(),
    getReels(),
    getAboutPhotos(),
  ]);

  const posterSrc = mediaUrl(settings?.hero_poster_path, PLACEHOLDERS.heroPoster)!;
  const videoSrc = mediaUrl(settings?.hero_video_path, PLACEHOLDERS.heroVideo)!;
  const { hero, wall } = splitReels(reels);

  return (
    <>
      <Hero calLink={settings?.cal_link} reels={hero} posterSrc={posterSrc} videoSrc={videoSrc} />
      <ServicesMarquee />
      <ReelsWall reels={wall} />
      <LogoStrip logos={logos} />
      <About
        photos={photos}
        intro={mediaUrl(settings?.intro_video_path)}
        poster={mediaUrl(settings?.intro_poster_path)}
        portraitSrc={mediaUrl(settings?.about_photo_path, PLACEHOLDERS.aboutPortrait)!}
        resumeHref={mediaUrl(settings?.resume_path)}
        availableForProjects={settings?.available_for_projects ?? true}
        availableForWork={settings?.available_for_work ?? true}
      />
      <StatsBand videoSrc={videoSrc} posterSrc={posterSrc} stats={stats} />
      <ServicesList services={services} />
      <FeaturedWork projects={featured} />
      <Testimonials testimonials={testimonials} />
      <ContactSection settings={settings} services={services} />
    </>
  );
}
