import type { Metadata } from "next";
import { site } from "@/lib/site";
import { authors } from "@/lib/authors";
import { buildMetadata } from "@/lib/seo";
import { getLocale } from "@/lib/i18n/get-locale";
import { getMessages } from "@/lib/i18n/messages";
import { localePath } from "@/lib/i18n/config";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import SectionHeading from "@/components/SectionHeading";
import { Scale, Shield, Search } from "@/components/icons";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const m = getMessages(locale);
  return buildMetadata({
    title: m.about.h1,
    description: `${site.name} ${m.about.subtitle}`,
    path: "/about-us",
    locale,
  });
}

export default async function AboutPage() {
  const locale = await getLocale();
  const m = getMessages(locale);

  const principles = [
    { icon: Search, ...m.about.principles[0] },
    { icon: Scale, ...m.about.principles[1] },
    { icon: Shield, ...m.about.principles[2] },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <Breadcrumbs
        items={[
          { name: m.common.home, path: localePath(locale, "/") },
          { name: m.nav.about, path: localePath(locale, "/about-us") },
        ]}
      />

      {/* Hero */}
      <header className="mx-auto mt-8 max-w-3xl text-center">
        <span className="inline-block rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-700">
          {m.about.badge}
        </span>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          {m.about.h1}
        </h1>
        <p className="mt-5 text-lg leading-8 text-slate-600">
          {site.name} {m.about.subtitle}
        </p>
      </header>

      {/* Principles */}
      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {principles.map((p) => (
          <div key={p.title} className="surface p-7">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-700">
              <p.icon className="h-6 w-6" />
            </span>
            <h2 className="mt-5 text-lg font-bold text-slate-900">{p.title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{p.body}</p>
          </div>
        ))}
      </div>

      {/* Methodology */}
      <section className="mt-20">
        <SectionHeading
          eyebrow={m.about.methodEyebrow}
          title={m.about.methodTitle}
          description={m.about.methodDescription}
        />
        <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <th className="px-5 py-3.5 font-semibold">
                  {m.about.methodCategory}
                </th>
                <th className="px-5 py-3.5 font-semibold">
                  {m.about.methodWeight}
                </th>
                <th className="px-5 py-3.5 font-semibold">
                  {m.about.methodLooksFor}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {m.about.scoring.map((s) => (
                <tr key={s.label} className="align-top">
                  <td className="px-5 py-4 font-semibold text-slate-900">
                    {s.label}
                  </td>
                  <td className="px-5 py-4 text-brand-700">{s.weight}</td>
                  <td className="px-5 py-4 text-slate-600">{s.body}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Editorial independence */}
      <section className="mt-20 grid gap-10 lg:grid-cols-2">
        <div className="surface p-8">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            {m.about.moneyTitle}
          </h2>
          <p className="mt-4 text-[17px] leading-8 text-slate-600">
            {site.name} {m.about.moneyBody[0]}
          </p>
          <p className="mt-4 text-[17px] leading-8 text-slate-600">
            {m.about.moneyBody[1]}
          </p>
        </div>
        <div className="surface p-8">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            {m.about.promiseTitle}
          </h2>
          <ul className="mt-4 space-y-3 text-[17px] leading-8 text-slate-600">
            {m.about.promise.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-2.5 text-brand-600" aria-hidden="true">
                  ✓
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Team */}
      <section className="mt-20">
        <SectionHeading
          eyebrow={m.about.teamEyebrow}
          title={m.about.teamTitle}
          description={m.about.teamDescription}
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {authors.map((a) => {
            const initials = a.name
              .split(" ")
              .map((n) => n[0])
              .slice(0, 2)
              .join("");
            return (
              <div key={a.slug} className="surface p-7">
                <div className="flex items-center gap-4">
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand-600 text-xl font-bold text-white">
                    {initials}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      {a.name}
                    </h3>
                    <p className="text-sm text-brand-700">{a.role}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-6 text-slate-600">
                  {a.bio[0]}
                </p>
                <Link
                  href={localePath(locale, `/author/${a.slug}`)}
                  className="focus-ring mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-800"
                >
                  {m.common.viewFullProfile}
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="mt-20 text-center">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          {m.about.ctaTitle}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-lg text-slate-600">
          {m.about.ctaSubtitle}
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href={localePath(locale, "/reviews")}
            className="focus-ring inline-flex items-center justify-center rounded-lg bg-red-600 px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-red-700"
          >
            {m.about.ctaBrowse}
          </Link>
          <Link
            href={localePath(locale, "/contact-us")}
            className="focus-ring inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-6 py-3.5 text-base font-semibold text-slate-700 transition-colors hover:border-slate-400"
          >
            {m.about.ctaContact}
          </Link>
        </div>
      </section>
    </div>
  );
}
