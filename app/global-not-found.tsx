import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import { isAppLocale } from "../i18n/literals";
import { routing } from "../i18n/routing";
import NotFound from "./[locale]/not-found";
import "./globals.css";

export const metadata: Metadata = {
  robots: { index: false, follow: true },
};

export default async function GlobalNotFound() {
  const locale = await getLocale();
  const lang = isAppLocale(locale) ? locale : routing.defaultLocale;

  return (
    <html lang={lang} className="h-full antialiased">
      <body>
        <NotFound />
      </body>
    </html>
  );
}
