import Script from "next/script";
import { site } from "@/lib/site";

/**
 * Google Tag Manager. Loads the gtm.js container and initialises the dataLayer
 * on every page. `beforeInteractive` places the snippet in <head> so it fires
 * as early as possible; gtm.js is async, so it does not block rendering or
 * harm Core Web Vitals.
 */
export default function Analytics() {
  const id = site.analytics.google;
  const ga4 = site.analytics.ga4;
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtm.js?id=${id}`}
        strategy="beforeInteractive"
      />
      <Script id="gtm-init" strategy="beforeInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
      </Script>
      {ga4 ? (
        <>
          {/* Direct GA4 property. Page views are suppressed (GTM already
              reports them); this tag exists to fire "generate_lead" on
              every form submit, as requested by the client. */}
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${ga4}`}
            strategy="beforeInteractive"
          />
          <Script id="ga4-lead-tracking" strategy="beforeInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${ga4}', { send_page_view: false });
document.addEventListener("submit", function (e) {
  if (e.target && e.target.tagName === "FORM") {
    gtag("event", "generate_lead", {
      event_category: "lead",
      event_label: (e.target.id || e.target.className || "form"),
      value: 1
    });
  }
}, true);`}
          </Script>
        </>
      ) : null}
    </>
  );
}
