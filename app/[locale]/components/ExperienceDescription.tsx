"use client";

import { useSyncExternalStore } from "react";

// The first role on the portfolio started in May 2021.
const experienceStart = { year: 2021, month: 5 };
const calendar = new Intl.DateTimeFormat("en", {
  timeZone: "Europe/Madrid",
  year: "numeric",
  month: "numeric",
});

export function getExperienceYears(now = new Date()) {
  const parts = calendar.formatToParts(now);
  const year = Number(parts.find((part) => part.type === "year")?.value);
  const month = Number(parts.find((part) => part.type === "month")?.value);
  return Math.max(0, year - experienceStart.year - Number(month < experienceStart.month));
}

function subscribe(onChange: () => void) {
  const timer = window.setInterval(onChange, 60_000);
  window.addEventListener("focus", onChange);
  document.addEventListener("visibilitychange", onChange);
  return () => {
    window.clearInterval(timer);
    window.removeEventListener("focus", onChange);
    document.removeEventListener("visibilitychange", onChange);
  };
}

function getServerSnapshot() {
  return null;
}

type ExperienceDescriptionProps = {
  experience: { since: string; year: string; years: string };
};

export default function ExperienceDescription({
  experience,
}: ExperienceDescriptionProps) {
  const years = useSyncExternalStore(subscribe, getExperienceYears, getServerSnapshot);
  const description =
    years === null || years === 0
      ? experience.since
      : years === 1
        ? experience.year
        : experience.years.replace("{years}", String(years));

  return (
    <p className="text-sm leading-snug font-semibold text-neutral-200 min-[375px]:text-base md:text-lg">
      {description}
    </p>
  );
}
