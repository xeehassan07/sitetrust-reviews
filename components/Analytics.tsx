import Script from "next/script";
import { site } from "@/lib/site";

/**
 * Google Analytics 4. Loads the gtag.js loader and configures the measurement
 * ID on every page. `afterInteractive` keeps it out of the critical path while
 * still firing early enough to capture pageviews reliably.
 */
export default function Analytics() {
  const id = site.analytics.google;
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${id}`}
        strategy="afterInteractive"
      />
      <Script id="gtag-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${id}');`}
      </Script>
    </>
  );
}
