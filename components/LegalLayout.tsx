import type { ReactNode } from "react";
import Breadcrumbs from "@/components/Breadcrumbs";
import { getLocale } from "@/lib/i18n/get-locale";
import { getMessages } from "@/lib/i18n/messages";
import { localePath } from "@/lib/i18n/config";

/** Shared page shell for the legal pages (consistent SEO + prose). */
export default async function LegalLayout({
  title,
  description,
  updated,
  children,
}: {
  title: string;
  description: string;
  updated?: string;
  children: ReactNode;
}) {
  const locale = await getLocale();
  const m = getMessages(locale);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Breadcrumbs
        items={[
          { name: m.common.home, path: localePath(locale, "/") },
          { name: title, path: "" },
        ]}
      />

      <header className="mt-6">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 text-lg text-slate-500">{description}</p>
        {updated && (
          <p className="mt-4 text-sm text-slate-400">
            {m.common.lastUpdated}: {updated}
          </p>
        )}
      </header>

      <div className="prose-page mt-8">{children}</div>
    </div>
  );
}
