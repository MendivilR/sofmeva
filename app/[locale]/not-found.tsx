import { useTranslations } from "next-intl";
import { buttonClasses } from "@/components/ui/Button";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("notFound");

  return (
    <section className="flex min-h-svh items-center bg-cream">
      <div className="mx-auto w-full max-w-7xl px-5 pt-28 pb-20 md:px-8">
        <p className="font-display text-5xl leading-none text-magenta md:text-6xl" aria-hidden="true">
          404
        </p>
        <h1 className="mt-6 max-w-3xl font-display text-3xl md:text-4xl">{t("title")}</h1>
        <Link href="/" className={`${buttonClasses({ variant: "primary", size: "lg" })} mt-10`}>
          {t("cta")}
        </Link>
      </div>
    </section>
  );
}
