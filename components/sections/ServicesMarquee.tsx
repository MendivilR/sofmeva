import { useMessages, useTranslations } from "next-intl";
import { Marquee } from "@/components/ui/Marquee";

export function ServicesMarquee() {
  const messages = useMessages() as { marquee: { items: string[] } };
  const t = useTranslations("nav");
  return (
    <section id="marquee" aria-label={t("services")} className="overflow-x-clip">
      <div className="-rotate-[1.5deg] border-y-2 border-ink bg-lime py-5 text-ink">
        <Marquee items={messages.marquee.items} className="font-sans text-xl font-extrabold tracking-label md:text-2xl [font-stretch:125%]" />
      </div>
    </section>
  );
}
