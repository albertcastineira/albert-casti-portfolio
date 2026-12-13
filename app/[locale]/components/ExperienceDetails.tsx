"use client";

import { ArrowUpRight, X } from "lucide-react";
import { useId, useRef, type ReactNode } from "react";
import ScrambleText from "./ScrambleText";

type ExperienceDetailsProps = {
  company: string;
  role: string;
  period: string;
  openLabel: string;
  closeLabel: string;
  contentLabel: string;
  children: ReactNode;
};

export default function ExperienceDetails({
  company,
  role,
  period,
  openLabel,
  closeLabel,
  contentLabel,
  children,
}: ExperienceDetailsProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const pointerStartedOnBackdrop = useRef(false);
  const dialogId = useId();
  const titleId = `${dialogId}-title`;
  const roleId = `${dialogId}-role`;
  const periodId = `${dialogId}-period`;

  function openDialog() {
    dialogRef.current?.showModal();
    pointerStartedOnBackdrop.current = false;
    contentRef.current?.scrollTo(0, 0);
    titleRef.current?.focus({ preventScroll: true });
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="dialog"
        aria-controls={dialogId}
        onClick={openDialog}
        className="scramble-action group absolute inset-0 z-10 flex cursor-pointer items-end px-5 pb-4 text-left text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primary) [--scramble-highlight:var(--glow-soft)] [--scramble-text-glow:var(--glow-soft)] md:px-6 md:pb-5"
      >
        <span className="scramble-surface inline-flex min-h-9 items-center gap-2 border border-(--ui-border) bg-(--ui-surface) px-3 text-neutral-200 transition-colors group-hover:border-(--primary)/50 group-hover:bg-neutral-800 group-focus-visible:border-(--primary) motion-reduce:transition-none">
          <ScrambleText text={openLabel} />
          <span className="sr-only"> · {company}</span>
          <ArrowUpRight
            aria-hidden="true"
            size={16}
            className="text-(--text-muted) group-hover:text-(--primary) group-focus-visible:text-(--primary)"
          />
        </span>
      </button>
      <dialog
        ref={dialogRef}
        id={dialogId}
        aria-labelledby={titleId}
        aria-describedby={`${roleId} ${periodId}`}
        onClose={() => triggerRef.current?.focus({ preventScroll: true })}
        onPointerDown={(event) => {
          pointerStartedOnBackdrop.current = event.target === event.currentTarget;
        }}
        onClick={(event) => {
          if (pointerStartedOnBackdrop.current && event.target === event.currentTarget) {
            event.currentTarget.close();
          }
          pointerStartedOnBackdrop.current = false;
        }}
        className="experience-dialog fixed inset-0 m-auto max-h-[calc(100dvh-1rem)] w-[calc(100%-1rem)] max-w-2xl flex-col overflow-hidden border border-(--ui-border) border-t-2 border-t-(--primary) bg-(--ui-surface) text-white shadow-[0_0_40px_var(--glow-soft)] backdrop:bg-black/75 open:flex sm:max-h-[calc(100dvh-2rem)] sm:w-[calc(100%-2rem)]"
      >
        <header className="flex shrink-0 items-start justify-between gap-3 border-b border-(--ui-border-soft) px-4 py-3 sm:px-6 sm:py-4">
          <div className="min-w-0">
            <h3
              ref={titleRef}
              id={titleId}
              tabIndex={-1}
              className="text-xl leading-tight font-bold wrap-anywhere outline-none sm:text-2xl"
            >
              {company}
            </h3>
            <p id={roleId} className="mt-1 text-[#F9B5AC]">
              {role}
            </p>
            <p id={periodId} className="ui-status-badge mt-2">
              {period}
            </p>
          </div>
          <button
            type="button"
            aria-label={closeLabel}
            onClick={() => dialogRef.current?.close()}
            className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center text-(--text-soft) hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primary)"
          >
            <X aria-hidden="true" size={20} />
          </button>
        </header>
        <div
          ref={contentRef}
          role="region"
          aria-label={contentLabel}
          tabIndex={0}
          className="min-h-0 overflow-y-auto overscroll-contain focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--primary)"
        >
          {children}
        </div>
      </dialog>
    </>
  );
}
