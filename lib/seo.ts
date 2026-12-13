import { routing } from "../i18n/routing";

export const productionSiteUrl = "https://www.albertcasti.com";

export const siteUrlObject = new URL(
  process.env.NODE_ENV === "production"
    ? productionSiteUrl
    : process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000",
);
export const siteUrl = siteUrlObject.origin;

export const localeUrls = Object.fromEntries(
  routing.locales.map((locale) => [locale, `${siteUrl}/${locale}`]),
);

export const languageAlternates = {
  ...localeUrls,
  "x-default": localeUrls[routing.defaultLocale],
};

export const socialPreviewSize = { width: 1200, height: 630 };
