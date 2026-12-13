import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { Inter } from "next/font/google";
import { isAppLocale, literals } from "../../i18n/literals";
import { routing } from "../../i18n/routing";
import {
  languageAlternates,
  localeUrls,
  siteUrlObject,
  socialPreviewSize,
} from "../../lib/seo";
import "../globals.css";
import "aos/dist/aos.css";

const interFont = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isAppLocale(locale)) {
    return { robots: { index: false, follow: true } };
  }

  const { hero, seo } = literals[locale];
  const canonical = localeUrls[locale];
  const image = `${canonical}/social-preview`;

  return {
    metadataBase: siteUrlObject,
    title: {
      absolute: seo.title,
    },
    description: hero.seoDescription,
    applicationName: seo.siteName,
    authors: [{ name: hero.title }],
    creator: hero.title,
    publisher: hero.title,
    icons: {
      icon: "/favicon.ico",
      shortcut: "/favicon.ico",
      apple: "/favicon.ico",
    },
    alternates: {
      canonical,
      languages: languageAlternates,
    },
    openGraph: {
      type: "website",
      siteName: seo.siteName,
      title: seo.title,
      description: hero.seoDescription,
      locale: seo.openGraphLocale,
      alternateLocale: routing.locales
        .filter((alternate) => alternate !== locale)
        .map((alternate) => literals[alternate].seo.openGraphLocale),
      url: canonical,
      images: [
        {
          url: image,
          ...socialPreviewSize,
          alt: seo.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: hero.seoDescription,
      images: [{ url: image, alt: seo.imageAlt }],
      creator: "@albertcastineira",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    verification: {
      google: "TIeKO0RmQkFTItvuTnRza48gr9bG2ItEKra2A246Xro",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const resolvedLocale = isAppLocale(locale) ? locale : routing.defaultLocale;

  setRequestLocale(resolvedLocale);
  const messages = await getMessages({ locale: resolvedLocale });

  return (
    <html lang={resolvedLocale} className="h-full antialiased">
      <body
        className={`${interFont.className} flex min-h-full flex-col bg-[#131313]`}
      >
        <NextIntlClientProvider locale={resolvedLocale} messages={messages}>
          {children}
        </NextIntlClientProvider>
        <Analytics />
      </body>
    </html>
  );
}
