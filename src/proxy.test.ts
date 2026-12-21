import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { unstable_doesMiddlewareMatch as doesProxyMatch } from "next/experimental/testing/server";

import { enabledLocales, locales } from "@/i18n/config";
import { config } from "./proxy";

const runsOn = (url: string) => doesProxyMatch({ config, nextConfig: {}, url });

describe("proxy matcher", () => {
  it("skips pages of enabled locales", () => {
    for (const locale of enabledLocales) {
      for (const path of ["", "/blog", "/blog?q=react", "/projects/shanverse", "/games/go"]) {
        assert.equal(runsOn(`/${locale}${path}`), false, `/${locale}${path}`);
      }
    }
  });

  it("runs on URLs that need a redirect", () => {
    for (const url of ["/", "/about", "/blog?tag=react", "/english", "/en-US/blog"]) assert.equal(runsOn(url), true, url);
    for (const locale of locales) {
      if (!enabledLocales.includes(locale)) assert.equal(runsOn(`/${locale}/blog`), true, locale);
      assert.equal(runsOn(`/${locale}/blog?tag=react`), true, `/${locale}/blog?tag=react`);
    }
  });

  it("leaves API routes and files alone", () => {
    for (const url of ["/api/og", "/_next/static/chunk", "/robots.txt"]) assert.equal(runsOn(url), false, url);
  });
});
