import { ImageResponse } from "next/og";
import { site } from "@/lib/site";
import { defaultLocale, isLocale, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { getLocalizedReview } from "@/lib/i18n/reviews";

export const alt = "Platform review";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function ReviewOpengraphImage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  const locale: Locale = isLocale(lang) ? lang : defaultLocale;
  const review = getLocalizedReview(slug, locale);
  if (!review) return;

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
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: 26,
            }}
          >
            <span style={{ color: "#818cf8", fontWeight: 700 }}>
              {site.name}
            </span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              background: "linear-gradient(135deg, #6366f1, #7c3aed)",
              color: "#ffffff",
              fontSize: 34,
              fontWeight: 800,
              padding: "10px 24px",
              borderRadius: 16,
            }}
          >
            {review.rating.toFixed(1)} / 5
          </div>
        </div>

        {/* Platform name */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 84,
              fontWeight: 800,
              letterSpacing: -2,
              lineHeight: 1.05,
              color: "#ffffff",
            }}
          >
            {review.name}
          </div>
          <div
            style={{
              fontSize: 30,
              color: "#94a3b8",
              marginTop: 22,
              maxWidth: 840,
              lineHeight: 1.4,
            }}
          >
            {review.tagline}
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
          <div style={{ display: "flex" }}>
            {review.badge} - {review.category}
          </div>
          <div
            style={{
              display: "flex",
              color: "#818cf8",
              fontWeight: 600,
            }}
          >
            {m.common.readFullReview}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
