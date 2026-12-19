import { Body, Html, Link, Text } from "@react-email/components";
import type { Locale } from "@/i18n/routing";

export function AutoReply({ locale, calUrl }: { locale: Locale; calUrl: string }) {
  return (
    <Html lang={locale}>
      <Body>
        <Text>
          {locale === "es"
            ? "Gracias por escribirme. Recibí tu mensaje y te respondo en menos de 24 horas. Si prefieres hablar antes, agenda una llamada aquí: "
            : "Thanks for reaching out. I've received your message and I'll reply within 24 hours. If you'd rather talk sooner, you can book a call here: "}
          <Link href={calUrl}>{calUrl}</Link>. — Sofia
        </Text>
      </Body>
    </Html>
  );
}
