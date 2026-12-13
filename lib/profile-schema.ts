import { literals, type AppLocale } from "../i18n/literals";
import { routing } from "../i18n/routing";
import { localeUrls, siteUrl, siteUrlObject } from "./seo";

export function getProfileSchema(locale: AppLocale) {
  const { hero, projects, seo } = literals[locale];
  const canonical = localeUrls[locale];
  const personId = `${siteUrl}/#person`;
  const websiteId = `${siteUrl}/#website`;
  const projectsId = `${canonical}#projects`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${canonical}#profile`,
        url: canonical,
        name: seo.title,
        description: hero.seoDescription,
        inLanguage: locale,
        mainEntity: { "@id": personId },
        isPartOf: { "@id": websiteId },
        mentions: { "@id": projectsId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: hero.title,
        alternateName: ["Albert Castineira", "Albert Dev"],
        url: localeUrls[routing.defaultLocale],
        image: new URL("/AlbertCastiñeira.png", siteUrlObject).href,
        jobTitle: seo.role,
        knowsAbout: seo.expertise,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Barcelona",
          addressCountry: "ES",
        },
        sameAs: [hero.linkedinUrl, hero.githubUrl],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: hero.title,
        alternateName: "Albert Dev",
        url: siteUrl,
        inLanguage: routing.locales,
        publisher: { "@id": personId },
      },
      {
        "@type": "ItemList",
        "@id": projectsId,
        name: projects.structuredDataTitle,
        itemListElement: projects.items.map((project, index) => {
          const repository = "githubUrl" in project ? project.githubUrl : undefined;
          const demo = "liveUrl" in project ? project.liveUrl : undefined;

          return {
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": repository ? "SoftwareSourceCode" : "WebApplication",
              name: project.title,
              description: project.description,
              url: demo ?? repository,
              ...(repository && { codeRepository: repository }),
              keywords: project.technologies,
              contributor: { "@id": personId },
            },
          };
        }),
      },
    ],
  };
}
