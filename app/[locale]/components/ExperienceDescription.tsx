"use client";

import { useCalendarValue } from "./useCalendarValue";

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

type ExperienceDescriptionProps = {
  experience: { since: string; year: string; years: string };
};

export default function ExperienceDescription({
  experience,
}: ExperienceDescriptionProps) {
  const years = useCalendarValue(getExperienceYears);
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
