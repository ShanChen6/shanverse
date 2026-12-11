import * as React from "react";
import { Suspense } from "react";
import { PageContainer, PageHeader } from "@/components/layout";
import { FileText, Languages } from "lucide-react";

import { Breadcrumb } from "@/components/layout/breadcrumb";
import { ROUTES } from "@/constants/routes";
import { getBlogData } from "@/features/blog/blog-data";
import { BlogResults, BlogResultsFromUrl } from "@/features/blog/components/BlogResults";
import { getTranslator } from "@/i18n/server";
import { BlogDataSkeleton } from "@/components/common/PageSkeletons";
import { buildAbsoluteUrl, buildPageMetadata, SEO_CONFIG } from "@/config/seo.config";
import { JsonLd } from "@/components/seo/JsonLd";

// Filtered views (?q, ?category, ?page) share this page's canonical URL, so search engines index only /blog.
export async function generateMetadata() {
  const { locale, t } = await getTranslator();
  return buildPageMetadata({ locale, path: "/blog", title: t("metadata.blogTitle"), description: t("metadata.blogDescription"), keywords: ["frontend", "backend", "system design", "software engineering"], blogOnly: true });
}

async function BlogDataSection() {
  const data = await getBlogData();
  // The prerendered HTML holds the unfiltered first page; the URL query is applied in the browser.
  return (
    <Suspense fallback={<BlogResults data={data} />}>
      <BlogResultsFromUrl data={data} />
    </Suspense>
  );
}

async function BlogMeta() {
  const [{ t }, data] = await Promise.all([getTranslator(), getBlogData()]);
  const count = data.posts.length;
  return (
    <ul className="-mt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-foreground-secondary">
      {count ? <li className="inline-flex items-center gap-1.5"><FileText aria-hidden="true" className="size-4 text-muted" />{t(count === 1 ? "blog.articleCountOne" : "blog.articleCountOther", { count })}</li> : null}
      <li className="inline-flex items-center gap-1.5"><Languages aria-hidden="true" className="size-4 text-muted" />{t("blog.writtenInVietnamese")}</li>
    </ul>
  );
}

// Old /blog?tag= links are redirected to the tag page by src/proxy.ts.
export default async function BlogPage() {
  const { locale, t } = await getTranslator();
  return <PageContainer>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "Blog", name: "Shanverse Blog", description: t("metadata.blogDescription"), url: buildAbsoluteUrl(`/${locale}/blog`), inLanguage: "vi-VN", author: { "@type": "Person", name: SEO_CONFIG.author }, publisher: { "@type": "Person", name: SEO_CONFIG.author } }} />
    <Breadcrumb items={[{ label: t("common.home"), href: ROUTES.HOME }, { label: t("common.blog") }]} />
    <PageHeader eyebrow={t("blog.pageEyebrow")} title={t("blog.title")} description={t("blog.description")} />
    <Suspense fallback={null}><BlogMeta /></Suspense>
    <Suspense fallback={<BlogDataSkeleton label={t("common.loadingArticles")} />}><BlogDataSection /></Suspense>
  </PageContainer>;
}
