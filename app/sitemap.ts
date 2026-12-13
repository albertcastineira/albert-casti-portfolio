import type { MetadataRoute } from "next";
import { routing } from "../i18n/routing";
import { languageAlternates, localeUrls } from "../lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return routing.locales.map((locale) => ({
    url: localeUrls[locale],
    alternates: {
      languages: languageAlternates,
    },
  }));
}
