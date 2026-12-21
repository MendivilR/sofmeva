import type { Metadata } from "next";
import { alternates, siteUrl } from "@/lib/seo";
import { connection } from "next/server";
import { splitReels } from "@/lib/reels";
import { ReelsWall, Testimonials } from "@/components/sections/Deferred";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { About } from "@/components/sections/About";
import { ContactSection } from "@/components/sections/ContactSection";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { Hero } from "@/components/sections/Hero";
import { LogoStrip } from "@/components/sections/LogoStrip";
import { ServicesList } from "@/components/sections/ServicesList";
import { ServicesMarquee } from "@/components/sections/ServicesMarquee";
import { StatsBand } from "@/components/sections/StatsBand";
import { mediaUrl, PLACEHOLDERS } from "@/lib/media";
import { getAboutPhotos, getReels, getFeaturedProjects, getLogos, getServices, getSettings, getStats, getTestimonials } from "@/lib/queries";

export const revalidate = 3600;

type HomeProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: HomeProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: alternates(locale, "/"),
  };
}

export default async function Home({ params }: HomeProps) {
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
  const url = siteUrl();
  const personId = url + "/#person";
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: "Sofia Mendivil",
        jobTitle: "Social Media Marketer & Content Creator",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Brooklyn",
          addressRegion: "NY",
          addressCountry: "US",
        },
        url,
        sameAs: [
          settings?.instagram_url,
          settings?.tiktok_url,
          settings?.youtube_url,
          settings?.linkedin_url,
        ].filter((link) => link != null),
      },
      {
        "@type": "ProfessionalService",
        name: "Sofia Mendivil",
        url,
        areaServed: "US",
        founder: { "@id": personId },
        knowsLanguage: ["en", "es"],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Hero calLink={settings?.cal_link} reels={hero} posterSrc={posterSrc} videoSrc={videoSrc} />
      <ServicesMarquee />
      {wall.length ? <ReelsWall reels={wall} /> : <section id="reels" hidden />}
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
      {testimonials.length ? <Testimonials testimonials={testimonials} /> : <section id="testimonials" hidden />}
      <ContactSection settings={settings} services={services} />
    </>
  );
}
