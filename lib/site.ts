// ============================================================================
// SITE CONFIGURATION — change everything about the brand in one place.
// ============================================================================

export const site = {
  name: "Site Trust",
  legalName: "Site Trust Media",
  tagline: "Independent reviews of AI trading platforms",
  description:
    "In-depth, independent reviews of AI-powered trading platforms and websites. Compare features, pricing, security and real user experiences to find the right platform for you.",
  url: "https://site-trust.com",
  email: "hello@site-trust.com",
  social: {
    x: "https://x.com/sitetrust",
    youtube: "https://youtube.com/@sitetrust",
  },
  stats: {
    updated: "September 2026",
  },
  // Google Tag Manager container ID (loads GA4 via GTM).
  analytics: {
    google: "GTM-N2RRKXRC",
    // Direct GA4 property: fires "generate_lead" on every form submit.
    ga4: "G-JESBBBR2LX",
    // Microsoft Clarity project ID (session recording + heatmaps).
    clarity: "zqqjknr5bn",
  },
  // Google Search Console ownership verification token.
  verification: {
    google: "orT8Wkb_JJGBCdYJ4iYfFDGk3XhooHLzA-M7DaNxS1U",
  },
  leadForm: {
    // Form handler that receives lead-capture submissions (POST, JSON).
    // Set to "" to fall back to mailto.
    endpoint: "https://meridianc-au.com/homeMailAction.php",
    // Identifier the mailer stamps on each lead, so you can tell which
    // site/funnel it came from.
    offerName: "sitetrust-popup",
    // Field names your mailer script expects. Adjust these to match
    // homeMailAction.php if it reads different keys (e.g. "fname", "lname").
    fields: {
      firstName: "firstName",
      lastName: "lastName",
      email: "email",
      phone: "phone",
    },
  },
} as const;

export type NavLink = { href: string; label: string };

export const navLinks: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/reviews", label: "Reviews" },
  { href: "/best-ai-trading-platforms", label: "Best Platforms" },
  { href: "/about-us", label: "About" },
  { href: "/contact-us", label: "Contact" },
];

export const legalLinks: NavLink[] = [
  { href: "/affiliate-disclosure", label: "Affiliate Disclosure" },
  { href: "/risk-disclaimer", label: "Disclaimer" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-of-service", label: "Terms of Service" },
];
