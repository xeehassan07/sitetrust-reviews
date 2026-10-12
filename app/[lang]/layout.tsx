import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../globals.css";
import { site } from "@/lib/site";
import { locales, localeRegion, localePath, type Locale } from "@/lib/i18n/config";
import { getLocale } from "@/lib/i18n/get-locale";
import { getMessages } from "@/lib/i18n/messages";
import { absoluteUrl, jsonLdOrganization, jsonLdWebsite } from "@/lib/seo";
import Header, { type HeaderNav } from "@/components/Header";
import Footer from "@/components/Footer";
import LeadCaptureModal from "@/components/LeadCaptureModal";
import JsonLd from "@/components/JsonLd";
import Analytics from "@/components/Analytics";
import Clarity from "@/components/Clarity";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const ogImageUrl = absoluteUrl(localePath(locale, "/opengraph-image"));
  return {
    metadataBase: new URL(site.url),
    title: {
      default: `${site.name} | ${site.tagline}`,
      template: `%s | ${site.name}`,
    },
    description: site.description,
    applicationName: site.name,
    keywords: [
      "AI trading platform reviews",
      "AI trading websites",
      "AI stock scanner",
      "copy trading",
      "automated trading",
      "trading platform comparison",
    ],
    authors: [{ name: site.legalName }],
    creator: site.legalName,
    publisher: site.legalName,
    verification: { google: site.verification.google },
    formatDetection: { email: false, telephone: false, address: false },
    openGraph: {
      title: `${site.name} | ${site.tagline}`,
      description: site.description,
      url: site.url,
      siteName: site.name,
      locale: localeRegion[locale],
      type: "website",
      images: [{ url: ogImageUrl, width: 1200, height: 630, alt: site.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${site.name} | ${site.tagline}`,
      description: site.description,
      images: [ogImageUrl],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    icons: {
      icon: "/icon.svg",
      shortcut: "/icon.svg",
      apple: "/icon.svg",
    },
  };
}

function buildNav(locale: Locale): HeaderNav[] {
  const m = getMessages(locale);
  return [
    { href: "/", label: m.nav.home },
    { href: "/reviews", label: m.nav.reviews },
    { href: "/best-ai-trading-platforms", label: m.nav.best },
    { href: "/about-us", label: m.nav.about },
    { href: "/contact-us", label: m.nav.contact },
  ];
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getLocale();
  const m = getMessages(locale);

  return (
    <html lang={locale} translate="no" className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <JsonLd data={[jsonLdOrganization(), jsonLdWebsite(locale)]} />
        <Header
          locale={locale}
          nav={buildNav(locale)}
          compareLabel={m.nav.compare}
          menuOpenLabel={m.common.openMenu}
          menuCloseLabel={m.common.closeMenu}
          languageLabel={m.common.language}
        />
        <main className="flex-1">{children}</main>
        <Footer />
        <LeadCaptureModal labels={m.leadForm} />
        <Analytics />
        <Clarity />
      </body>
    </html>
  );
}
