import Link from "next/link";
import Logo from "@/components/Logo";
import { site } from "@/lib/site";
import { getLocale } from "@/lib/i18n/get-locale";
import { getMessages } from "@/lib/i18n/messages";
import { localePath } from "@/lib/i18n/config";

const NAV_HREFS = [
  "/",
  "/reviews",
  "/best-ai-trading-platforms",
  "/about-us",
  "/contact-us",
] as const;

export default async function Footer() {
  const locale = await getLocale();
  const m = getMessages(locale);
  const year = new Date().getFullYear();

  const nav = [
    { href: NAV_HREFS[0], label: m.nav.home },
    { href: NAV_HREFS[1], label: m.nav.reviews },
    { href: NAV_HREFS[2], label: m.nav.best },
    { href: NAV_HREFS[3], label: m.nav.about },
    { href: NAV_HREFS[4], label: m.nav.contact },
  ];

  const legal = [
    { href: "/affiliate-disclosure", label: m.legal.affiliate.title },
    { href: "/risk-disclaimer", label: m.legal.disclaimer.title },
    { href: "/privacy-policy", label: m.legal.privacy.title },
    { href: "/terms-of-service", label: m.legal.terms.title },
  ];

  return (
    <footer className="mt-20 bg-ink-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo tone="light" href={localePath(locale, "/")} />
            <p className="mt-4 max-w-sm text-sm leading-6 text-slate-400">
              {m.footer.description}
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              {m.footer.explore}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {nav.map((link) => (
                <li key={link.href}>
                  <Link
                    href={localePath(locale, link.href)}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              {m.footer.legal}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={localePath(locale, link.href)}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6">
          <p className="border-l-2 border-red-500/60 pl-3 text-xs leading-5 text-slate-500">
            <strong className="font-semibold text-red-400">
              {m.footer.riskDisclosureTitle}
            </strong>{" "}
            {m.footer.riskDisclosure}
          </p>
          <p className="mt-4 text-xs text-slate-500">
            © {year} {site.legalName}. {m.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
