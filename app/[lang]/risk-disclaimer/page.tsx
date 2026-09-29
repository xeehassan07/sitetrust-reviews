import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { getLocale } from "@/lib/i18n/get-locale";
import { getMessages } from "@/lib/i18n/messages";
import LegalPage from "@/components/LegalPage";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const doc = getMessages(locale).legal.disclaimer;
  return buildMetadata({
    title: doc.title,
    description: doc.description,
    path: "/risk-disclaimer",
    noIndex: true,
    locale,
  });
}

export default async function DisclaimerPage() {
  const locale = await getLocale();
  return <LegalPage doc={getMessages(locale).legal.disclaimer} />;
}
