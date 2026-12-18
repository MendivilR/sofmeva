import { setRequestLocale } from "next-intl/server";
import { About } from "@/components/sections/About";
import { Hero } from "@/components/sections/Hero";
import { LogoStrip } from "@/components/sections/LogoStrip";
import { ServicesMarquee } from "@/components/sections/ServicesMarquee";
import { StatsBand } from "@/components/sections/StatsBand";
import { mediaUrl, PLACEHOLDERS } from "@/lib/media";
import { getLogos, getSettings, getStats } from "@/lib/queries";

export const revalidate = 3600;

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [settings, stats, logos] = await Promise.all([getSettings(), getStats(), getLogos()]);

  const posterSrc = mediaUrl(settings?.hero_poster_path, PLACEHOLDERS.heroPoster)!;
  const videoSrc = mediaUrl(settings?.hero_video_path, PLACEHOLDERS.heroVideo);

  return (
    <>
      <Hero posterSrc={posterSrc} videoSrc={videoSrc} />
      <ServicesMarquee />
      <LogoStrip logos={logos} />
      <About
        portraitSrc={mediaUrl(settings?.about_photo_path, PLACEHOLDERS.aboutPortrait)!}
        resumeHref={mediaUrl(settings?.resume_path)}
        availableForProjects={settings?.available_for_projects ?? true}
        availableForWork={settings?.available_for_work ?? true}
      />
      <StatsBand stats={stats} />
      {/* Sections from step 07 onward (services, work, testimonials, contact) go here. */}
      <section id="contact" className="min-h-[50svh] bg-ink" />
    </>
  );
}
