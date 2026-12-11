import * as React from "react";
import { ArrowRight, Tags } from "lucide-react";

import { LocalizedLink as Link } from "@/components/i18n/LocalizedLink";

import { Breadcrumb } from "@/components/layout/breadcrumb";
import { PageContainer, PageHeader } from "@/components/layout";
import { buildPageMetadata } from "@/config/seo.config";
import { ROUTES } from "@/constants/routes";
import { getBlogData } from "@/features/blog/blog-data";
import { groupTagsByLetter, tagOptions } from "@/features/blog/blog-tags";
import { TagIndex } from "@/features/blog/components/TagIndex";
import { getTranslator } from "@/i18n/server";

export async function generateMetadata() {
  const { locale, t } = await getTranslator();
  return buildPageMetadata({ locale, path: "/blog/tags", title: t("blog.tagsTitle"), description: t("blog.tagsDescription"), blogOnly: true });
}

export default async function BlogTagsPage() {
  const [{ t }, data] = await Promise.all([getTranslator(), getBlogData()]);
  const groups = groupTagsByLetter(tagOptions(data.tags, data.posts));
  const tagCount = groups.reduce((sum, group) => sum + group.tags.length, 0);
  return (
    <PageContainer>
      <Breadcrumb items={[{ label: t("common.home"), href: ROUTES.HOME }, { label: t("common.blog"), href: ROUTES.BLOG }, { label: t("blog.tags") }]} />
      <div className="space-y-4">
        <PageHeader eyebrow={t("blog.tagsEyebrow")} title={t("blog.tagsTitle")} description={t("blog.tagsDescription")} />
        <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
          <li className="inline-flex items-center gap-1.5"><Tags aria-hidden="true" className="size-[15px]" />{t(tagCount === 1 ? "blog.tagCountOne" : "blog.tagCountOther", { count: tagCount })}</li>
          <li><Link href={ROUTES.BLOG} className="group inline-flex items-center gap-1 rounded-sm font-medium text-write focus-visible:ring-2 focus-visible:ring-primary">{t("blog.allArticles")}<ArrowRight aria-hidden="true" className="size-3.5 transition-transform group-hover:translate-x-0.5" /></Link></li>
        </ul>
      </div>
      <TagIndex groups={groups} />
    </PageContainer>
  );
}
