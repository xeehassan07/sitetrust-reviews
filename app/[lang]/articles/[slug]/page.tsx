import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLocale } from "@/lib/i18n/get-locale";
import { getMessages } from "@/lib/i18n/messages";
import { localePath } from "@/lib/i18n/config";
import { absoluteUrl, buildMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/i18n/format";
import { site } from "@/lib/site";
import { getAllDropPosts, getDropPost, postLocale } from "@/lib/drop/posts";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import "./drop-post.css";

export function generateStaticParams() {
  return getAllDropPosts().map((p) => ({ lang: postLocale(p), slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getLocale();
  const post = getDropPost(slug, locale);
  if (!post) return {};

  const path = `/articles/${post.slug}`;
  const meta = buildMetadata({
    title: post.seoTitle || post.title,
    description: post.description || post.excerpt?.replace(/<[^>]+>/g, "") || site.description,
    path,
    locale,
    type: "article",
    publishedTime: post.date,
    modifiedTime: post.dateModified || post.date,
  });

  // The post exists in one language only: canonical to itself, no hreflang fan-out.
  meta.alternates = { canonical: absoluteUrl(localePath(locale, path)) };

  if (post.ogImage) {
    const url = post.ogImage.startsWith("http") ? post.ogImage : `${site.url}${post.ogImage}`;
    const images = [{ url, width: 1200, height: 630, alt: post.title }];
    if (meta.openGraph) meta.openGraph.images = images;
    if (meta.twitter) meta.twitter.images = [url];
  }
  return meta;
}

export default async function DropArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const locale = await getLocale();
  const post = getDropPost(slug, locale);
  if (!post) notFound();

  const m = getMessages(locale);
  const path = localePath(locale, `/articles/${post.slug}`);

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    inLanguage: locale,
    mainEntityOfPage: absoluteUrl(path),
    ...(post.date ? { datePublished: post.date } : {}),
    dateModified: post.dateModified || post.date,
    ...(post.author ? { author: { "@type": "Person", name: post.author } } : {}),
    publisher: { "@type": "Organization", name: site.name, url: site.url },
  };

  return (
    <>
      <JsonLd data={articleLd} />
      <div className="mx-auto max-w-4xl px-4 pt-10 pb-16 sm:px-6">
        <Breadcrumbs
          items={[
            { name: m.common.home, path: localePath(locale, "/") },
            { name: post.title, path },
          ]}
        />
        <header className="mt-6 border-b border-slate-200 pb-8">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {post.title}
          </h1>
          <p className="mt-4 text-sm text-slate-500">
            {[
              post.author,
              post.date ? formatDate(post.date.slice(0, 10), locale) : null,
              post.readingTime,
            ]
              .filter(Boolean)
              .join(" · ")}
          </p>
        </header>
        {post.excerpt ? (
          <div
            className="mt-8 text-lg leading-8 text-slate-600"
            dangerouslySetInnerHTML={{ __html: post.excerpt }}
          />
        ) : null}
        <div
          className="ms-post mt-6"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </div>
    </>
  );
}
