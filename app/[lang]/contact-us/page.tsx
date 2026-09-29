import type { Metadata } from "next";
import { site } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";
import { getLocale } from "@/lib/i18n/get-locale";
import { getMessages } from "@/lib/i18n/messages";
import { localePath } from "@/lib/i18n/config";
import Breadcrumbs from "@/components/Breadcrumbs";
import ContactForm from "@/components/ContactForm";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const m = getMessages(locale);
  return buildMetadata({
    title: m.contact.h1,
    description: m.contact.subtitle,
    path: "/contact-us",
    locale,
  });
}

export default async function ContactPage() {
  const locale = await getLocale();
  const m = getMessages(locale);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <Breadcrumbs
        items={[
          { name: m.common.home, path: localePath(locale, "/") },
          { name: m.contact.breadcrumb, path: localePath(locale, "/contact-us") },
        ]}
      />

      <header className="mt-8 max-w-2xl">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900">
          {m.contact.h1}
        </h1>
        <p className="mt-3 text-lg text-slate-600">{m.contact.subtitle}</p>
      </header>

      <div className="mt-10 grid gap-10 lg:grid-cols-3">
        <div className="surface h-fit p-6">
          <h2 className="text-base font-semibold text-slate-900">
            {m.contact.details}
          </h2>
          <dl className="mt-4 space-y-4 text-sm">
            <div>
              <dt className="text-slate-500">{m.contact.email}</dt>
              <dd>
                <a
                  href={`mailto:${site.email}`}
                  className="focus-ring rounded font-medium text-brand-700 hover:text-brand-800"
                >
                  {site.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">{m.contact.responseTime}</dt>
              <dd className="text-slate-700">{m.contact.withinDays}</dd>
            </div>
            <div>
              <dt className="text-slate-500">{m.contact.press}</dt>
              <dd className="text-slate-700">{m.contact.pressHint}</dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-2">
          <div className="surface p-6 sm:p-8">
            <ContactForm labels={m.contact} />
          </div>
        </div>
      </div>
    </div>
  );
}
