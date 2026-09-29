import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { getLocale } from "@/lib/i18n/get-locale";
import { getMessages } from "@/lib/i18n/messages";
import LegalPage from "@/components/LegalPage";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const doc = getMessages(locale).legal.terms;
  return buildMetadata({
    title: doc.title,
    description: doc.description,
    path: "/terms-of-service",
    locale,
  });
}

export default async function TermsOfServicePage() {
  const locale = await getLocale();
  return <LegalPage doc={getMessages(locale).legal.terms} />;
}
