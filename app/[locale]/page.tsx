import Header from "./components/Header";
import AboutMeSection from "./components/AboutMeSection";
import HeroSection from "./components/HeroSection";
import ExperienceSection from "./components/ExperienceSection";
import ProjectsSection from "./components/ProjectsSection";
import Footer from "./components/Footer";
import AosInit from "./components/AosInit";
import { notFound } from "next/navigation";
import { isAppLocale, literals } from "../../i18n/literals";
import { getProfileSchema } from "../../lib/profile-schema";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isAppLocale(locale)) {
    notFound();
  }

  const pageLiterals = literals[locale];
  const profileJsonLd = JSON.stringify(getProfileSchema(locale)).replace(/</g, "\\u003c");

  return (
    <main className="flex min-h-screen flex-col">
      <AosInit />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: profileJsonLd }}
      />
      <Header
        locale={locale}
        literals={pageLiterals.header}
        languageSwitcherLiterals={pageLiterals.languageSwitcher}
      />
      <HeroSection literals={pageLiterals.hero} />
      <AboutMeSection literals={pageLiterals.aboutMeSection} />
      <ExperienceSection literals={pageLiterals.experience} />
      <ProjectsSection literals={pageLiterals.projects} />
      <Footer literals={pageLiterals.footer} />
    </main>
  );
}
