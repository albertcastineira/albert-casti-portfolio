"use client";

import { Check, ChevronDown, Globe } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { Link, usePathname } from "../../../i18n/navigation";
import { routing } from "../../../i18n/routing";
import type {
  AppLocale,
  LanguageSwitcherLiterals,
} from "../../../i18n/literals";

type LanguageSwitcherProps = {
  currentLocale: AppLocale;
  literals: LanguageSwitcherLiterals;
  onOpen?: () => void;
};

const languageNames = {
  es: "Español",
  en: "English",
  ca: "Català",
} satisfies Record<AppLocale, string>;

export default function LanguageSwitcher({
  currentLocale,
  literals,
  onOpen,
}: LanguageSwitcherProps) {
  const pathname = usePathname();
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const actionId = `${menuId}-action`;
  const currentId = `${menuId}-current`;

  useEffect(() => {
    if (!showLanguageMenu) return;

    function handleClickOutside(event: PointerEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowLanguageMenu(false);
      }
    }

    document.addEventListener("pointerdown", handleClickOutside);
    return () => document.removeEventListener("pointerdown", handleClickOutside);
  }, [showLanguageMenu]);

  function closeAndRestoreFocus() {
    setShowLanguageMenu(false);
    triggerRef.current?.focus({ preventScroll: true });
  }

  return (
    <div
      ref={menuRef}
      className="relative z-30"
      onBlur={(event) => {
        if (event.relatedTarget instanceof Node && !event.currentTarget.contains(event.relatedTarget)) {
          setShowLanguageMenu(false);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && showLanguageMenu) {
          event.preventDefault();
          event.stopPropagation();
          closeAndRestoreFocus();
        }
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        onClick={(event) => {
          event.currentTarget.focus({ preventScroll: true });
          if (!showLanguageMenu) onOpen?.();
          setShowLanguageMenu(!showLanguageMenu);
        }}
        className="group inline-flex min-h-11 cursor-pointer items-center gap-2 border border-(--ui-border) bg-(--ui-surface) px-2.5 text-sm font-medium text-neutral-200 transition-colors hover:border-neutral-500 hover:bg-neutral-800 aria-expanded:border-neutral-500 aria-expanded:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primary) motion-reduce:transition-none"
        aria-labelledby={`${actionId} ${currentId}`}
        aria-expanded={showLanguageMenu}
        aria-controls={menuId}
      >
        <Globe aria-hidden="true" size={16} className="text-(--text-muted)" />
        <span id={actionId} className="sr-only">{literals.ariaLabel}</span>
        <span id={currentId} lang={currentLocale} className="sr-only sm:not-sr-only">
          {languageNames[currentLocale]}
        </span>
        <span aria-hidden="true" className="sm:hidden">{currentLocale.toUpperCase()}</span>
        <ChevronDown
          aria-hidden="true"
          size={14}
          className="text-(--text-muted) transition-transform group-aria-expanded:rotate-180 motion-reduce:transition-none"
        />
      </button>
      <ul
        id={menuId}
        hidden={!showLanguageMenu}
        className="absolute top-full right-0 mt-2 max-h-[calc(100dvh-5rem)] w-48 max-w-[calc(100vw-2rem)] space-y-0.5 overflow-y-auto overscroll-contain rounded-lg border border-(--ui-border) bg-(--ui-surface) p-1.5 shadow-xl shadow-black/50 scheme-dark"
      >
        {routing.locales.map((locale) => {
          const isCurrent = currentLocale === locale;

          return (
            <li key={locale}>
              <Link
                href={pathname}
                locale={locale}
                lang={locale}
                hrefLang={locale}
                replace
                aria-current={isCurrent ? "page" : undefined}
                onClick={closeAndRestoreFocus}
                className="flex min-h-11 items-center justify-between gap-3 px-3 text-sm text-(--text-soft) transition-colors hover:bg-neutral-800 hover:text-white aria-[current=page]:bg-white/8 aria-[current=page]:font-medium aria-[current=page]:text-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--primary) motion-reduce:transition-none"
              >
                {languageNames[locale]}
                {isCurrent && <Check aria-hidden="true" size={16} className="text-(--primary)" />}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
