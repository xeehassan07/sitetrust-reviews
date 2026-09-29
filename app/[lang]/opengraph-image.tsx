import { ImageResponse } from "next/og";
import { site } from "@/lib/site";
import { defaultLocale, isLocale, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";

export const alt = `${site.name} | Independent AI Trading Platform Reviews`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : defaultLocale;
  const m = getMessages(locale);

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0b1220",
          color: "#ffffff",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        {/* Brand */}
        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              background: "linear-gradient(135deg, #6366f1, #4338ca)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg
              width="34"
              height="34"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ffffff"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 3.5l6.5 2.5v4.9c0 4-2.6 7-6.5 8.5-3.9-1.5-6.5-4.5-6.5-8.5V6L12 3.5z" />
              <path d="M9 12.2l2.1 2.1 3.9-4.4" />
            </svg>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: 32,
              fontWeight: 700,
              marginLeft: 20,
              letterSpacing: -1,
            }}
          >
            <span>{site.name}</span>
            <span style={{ color: "#ef4444" }}>.</span>
          </div>
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 68,
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: -2,
              maxWidth: 940,
              color: "#ffffff",
            }}
          >
            {m.home.h1}
          </div>
          <div
            style={{
              fontSize: 30,
              color: "#94a3b8",
              marginTop: 24,
              maxWidth: 780,
              lineHeight: 1.4,
            }}
          >
            {m.home.subtitle}
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 24,
            color: "#64748b",
          }}
        >
          <div style={{ display: "flex" }}>site-trust.com</div>
          <div style={{ display: "flex", color: "#818cf8", fontWeight: 600 }}>
            {m.home.browseAllReviews}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
