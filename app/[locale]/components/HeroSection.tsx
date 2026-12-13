import Image from "next/image";
import { Space_Grotesk } from "next/font/google";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import type { HeroLiterals } from "../../../i18n/literals";
import Button from "./Button";
import ExperienceDescription from "./ExperienceDescription";
import ScrambleText from "./ScrambleText";
import styles from "./HeroSection.module.css";

type HeroSectionProps = {
  literals: HeroLiterals;
};

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
});

const socialLinkClass =
  "group inline-flex size-11 shrink-0 items-center justify-center text-(--primary) transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--primary) focus-visible:ring-offset-2 focus-visible:ring-offset-[#131313] max-md:h-12 max-md:w-full max-md:gap-2 max-md:border max-md:border-(--ui-border) max-md:bg-(--ui-surface) max-md:px-3 max-md:transition-all max-md:hover:border-(--primary) max-md:hover:shadow-[0_8px_20px_rgba(255,84,75,0.24)] md:text-(--text-soft) md:hover:text-(--primary) md:focus-visible:text-(--primary) motion-safe:max-md:hover:-translate-y-0.5 motion-safe:max-md:active:translate-y-0 motion-reduce:transition-none";

const socialIconClass =
  "size-6 shrink-0 transition-transform duration-300 ease-out motion-safe:max-md:group-hover:scale-105 motion-reduce:transition-none md:size-8";

export default function HeroSection({ literals }: HeroSectionProps) {
  const subject = encodeURIComponent(literals.contactSubject);
  const mailtoHref = `mailto:${literals.contactEmail}?subject=${subject}`;

  return (
    <section
      id="hero"
      className="hero-atmosphere futuristic-section relative flex items-center justify-center overflow-hidden px-4 py-5 sm:px-6 sm:py-12 md:min-h-[calc(100svh-80px)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-6 hidden select-none lg:top-8 lg:block"
      >
        <div className="max-w-7xl mx-auto px-4 flex justify-end">
          <div
            className={`${spaceGrotesk.className} text-right text-[9px] sm:text-[10px] md:text-[12px] lg:text-[13px] tracking-wide leading-tight text-[#262626]`}
          >
            {literals.decoTopRight.map((line) => (
              <p className="text-[#262626]" key={line}>
                {line}
              </p>
            ))}
          </div>
        </div>
      </div>

      <div className="relative z-10 grid w-full max-w-7xl grid-cols-1 items-center gap-4 sm:gap-6 md:grid-cols-10 md:gap-10 lg:gap-14">
        <div className="flex justify-center md:col-span-4 md:self-stretch">
          <div className="hero-avatar-shell relative aspect-square w-full max-w-24 overflow-hidden border-4 border-white bg-neutral-900 min-[375px]:max-w-32 sm:max-w-40 md:aspect-auto md:max-w-[320px]">
            <Image
              src="/AlbertCastiñeira.png"
              alt={literals.imageAlt}
              fill
              sizes="(min-width: 768px) 320px, (min-width: 640px) 160px, (min-width: 375px) 128px, 96px"
              preload
              className="object-cover"
            />
          </div>
        </div>
        <div className="flex flex-col items-center gap-2.5 text-center sm:gap-4 md:col-span-6 md:items-start md:text-left">
          <h1
            className={`${spaceGrotesk.className} text-balance text-[2rem] leading-tight font-bold text-(--primary) sm:text-5xl lg:text-6xl`}
          >
            {literals.title}
          </h1>
          <p
            className={`${spaceGrotesk.className} text-balance text-xl leading-snug font-medium text-[#F9B5AC] lg:text-2xl`}
          >
            {literals.positioning}
          </p>
          <div className="max-w-xl space-y-2">
            <ExperienceDescription experience={literals.experience} />
            <p className="text-sm leading-relaxed text-(--text-soft) min-[375px]:text-base md:text-lg">
              {literals.description}
            </p>
          </div>
          <div className="mt-2 grid w-full max-w-sm grid-cols-[repeat(auto-fit,minmax(min(100%,10rem),1fr))] items-center gap-3 md:mt-1 md:flex md:w-auto md:max-w-none md:flex-wrap md:gap-x-4 md:gap-y-2">
            <div className="contents max-md:[&>a]:min-h-12 max-md:[&>a]:px-3 max-md:[&>a]:text-[0.9375rem] md:flex md:flex-wrap md:items-center md:gap-3 md:max-lg:[&>a]:px-4 md:max-lg:[&>a]:text-base motion-reduce:[&>a]:transition-none motion-reduce:[&>a]:hover:translate-y-0">
              <Button
                text={
                  <>
                    <ScrambleText
                      text={literals.experienceButton}
                      animateWithReducedMotion
                    />
                    <span className={styles.slices} aria-hidden="true">
                      {literals.experienceButton}
                    </span>
                  </>
                }
                href="#experience"
                aria-label={literals.experienceButton}
                className={`${styles.primaryButton} scramble-action scramble-surface [--primary-foreground:#131313]`}
              />
              <Button text={literals.contactButton} href={mailtoHref} variant="secondary" />
            </div>
            <div className="contents md:flex md:shrink-0 md:items-center md:gap-2">
              <span id="hero-social-new-tab" className="sr-only">
                {literals.socialNewTab}
              </span>
              <a
                href={literals.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={socialLinkClass}
                aria-label="LinkedIn"
                aria-describedby="hero-social-new-tab"
              >
                <FaLinkedin aria-hidden="true" className={socialIconClass} />
                <span className="text-sm font-medium whitespace-nowrap text-neutral-200 md:hidden">
                  LinkedIn
                </span>
              </a>
              <a
                href={literals.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={socialLinkClass}
                aria-label="GitHub"
                aria-describedby="hero-social-new-tab"
              >
                <FaGithub aria-hidden="true" className={socialIconClass} />
                <span className="text-sm font-medium whitespace-nowrap text-neutral-200 md:hidden">
                  GitHub
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
