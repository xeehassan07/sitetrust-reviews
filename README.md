# Site Trust - AI Trading Platform Reviews

A fast, SEO-optimised review site for AI trading platforms and websites, built
with **Next.js 16 (App Router)**, **TypeScript** and **Tailwind CSS v4**.

## Pages

| Route | Description |
| --- | --- |
| `/` | Home — hero, top picks, methodology, comparison table, FAQ |
| `/reviews` | All reviews with search, category filter and sorting |
| `/reviews/[slug]` | Single review — score breakdown, pros/cons, verdict, FAQ |
| `/about` | About + published review methodology |
| `/contact` | Contact page + form (opens the visitor's email client) |
| `/affiliate-disclosure` | Affiliate disclosure |
| `/disclaimer` | Disclaimer |
| `/privacy-policy` | Privacy policy |
| `/terms-of-service` | Terms of service |

Also included: `/sitemap.xml`, `/robots.txt`, a custom 404 page, an SVG
favicon, and auto-generated OpenGraph images (`/opengraph-image` and per-review).

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
```

## Before you publish (important)

1. **Set your domain & brand** — edit [`lib/site.ts`](lib/site.ts):
   `name`, `url` (used for canonical URLs, sitemap and structured data),
   `email` and social links. Replace the `site-trust.com` placeholder with
   your real domain.

2. **Replace the sample review data** — [`lib/reviews.ts`](lib/reviews.ts)
   contains **placeholder content** (ratings, pros/cons, pricing and verdicts
   are fictional samples to demonstrate the structure). Replace every review
   with your own original, fact-checked research before going live.

3. **Review the legal pages** — the legal copy is a sensible template, not legal
   advice. Have a qualified professional review it for your jurisdiction.

## Adding a review

Copy any object in the `reviews` array in [`lib/reviews.ts`](lib/reviews.ts),
change the fields, and it automatically appears on:

- the home page (cards + comparison table)
- the reviews listing (searchable / filterable)
- its own `/reviews/[slug]` page
- `sitemap.xml`
- JSON-LD structured data (Review + Product + FAQ)

## SEO features built in

- Per-page `metadata` (unique titles, descriptions, canonical URLs)
- OpenGraph + Twitter cards with auto-generated branded images
- JSON-LD structured data: `Organization`, `WebSite` (with SearchAction),
  `Review` / `Product` / `AggregateRating`, `BreadcrumbList`, `FAQPage`
- Dynamic `sitemap.xml` and `robots.txt`
- Semantic HTML, static rendering (SSG) for every page, fast by default
- Affiliate links consistently tagged `rel="sponsored nofollow"`

## Structure

```
app/                routes + sitemap/robots/not-found/opengraph-image
components/         header, footer, cards, rating widgets, JSON-LD, form
lib/site.ts         brand + navigation + legal links (edit this first)
lib/reviews.ts      review data model + sample data
lib/seo.ts          metadata + JSON-LD builders
```
