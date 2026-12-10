import * as React from "react";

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
  return (
    <PageContainer>
      <Breadcrumb items={[{ label: t("common.home"), href: ROUTES.HOME }, { label: t("common.blog"), href: ROUTES.BLOG }, { label: t("blog.tags") }]} />
      <PageHeader eyebrow={t("blog.pageEyebrow")} title={t("blog.tagsTitle")} description={t("blog.tagsDescription")} />
      <TagIndex groups={groups} />
    </PageContainer>
  );
}
