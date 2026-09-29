import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { getLocale } from "@/lib/i18n/get-locale";
import { getMessages } from "@/lib/i18n/messages";
import LegalPage from "@/components/LegalPage";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const doc = getMessages(locale).legal.privacy;
  return buildMetadata({
    title: doc.title,
    description: doc.description,
    path: "/privacy-policy",
    noIndex: true,
    locale,
  });
}

export default async function PrivacyPolicyPage() {
  const locale = await getLocale();
  return <LegalPage doc={getMessages(locale).legal.privacy} />;
}
