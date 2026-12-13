"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

type ScrambleTextProps = {
  text: string;
  animateWithReducedMotion?: boolean;
  className?: string;
};

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789./$";

function randomGlyph(original: string) {
  const choices = GLYPHS.replace(original.toUpperCase(), "");
  return choices[Math.floor(Math.random() * choices.length)];
}

export default function ScrambleText({
  text,
  animateWithReducedMotion = false,
  className = "",
}: ScrambleTextProps) {
  const [display, setDisplay] = useState(text);
  const textRef = useRef<HTMLSpanElement>(null);
  const timerRef = useRef<number | null>(null);

  const { characters, letterCount } = useMemo(() => {
    let letterCount = 0;
    const characters = Array.from(text, (character) => ({
      character,
      order: character.toLowerCase() !== character.toUpperCase() ? letterCount++ : -1,
    }));
    return { characters, letterCount };
  }, [text]);

  const stopAnimation = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setDisplay(text);
  }, [text]);

  const runAnimation = useCallback((reducedMotion: boolean) => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (letterCount === 0) return;

    let frame = 0;
    const framesPerLetter = reducedMotion ? 1 : 4;
    const frameInterval = reducedMotion ? 55 : 28;
    const totalFrames = letterCount + framesPerLetter - 1;

    function renderFrame() {
      if (frame === totalFrames) {
        stopAnimation();
        return;
      }

      const next = characters
        .map(({ character, order }) => {
          const age = frame - order;
          return order >= 0 && age >= 0 && age < framesPerLetter
            ? randomGlyph(character)
            : character;
        })
        .join("");

      setDisplay(next);
      frame += 1;
    }

    renderFrame();
    timerRef.current = window.setInterval(renderFrame, frameInterval);
  }, [characters, letterCount, stopAnimation]);

  useEffect(() => {
    const trigger = textRef.current?.closest<HTMLElement>("button, a[href]");
    if (!trigger) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let pointerInside = false;

    function play() {
      if (!motionPreference.matches || animateWithReducedMotion) {
        runAnimation(motionPreference.matches);
      }
    }

    function handlePointerHover(event: PointerEvent) {
      if (event.pointerType === "touch" || pointerInside) return;
      pointerInside = true;
      play();
    }

    function handlePointerLeave() {
      pointerInside = false;
      stopAnimation();
    }

    function handleFocus() {
      if (trigger?.matches(":focus-visible")) play();
    }

    function handleMotionChange() {
      if (motionPreference.matches) stopAnimation();
    }

    trigger.addEventListener("pointerenter", handlePointerHover);
    trigger.addEventListener("pointermove", handlePointerHover);
    trigger.addEventListener("pointerleave", handlePointerLeave);
    trigger.addEventListener("focus", handleFocus);
    trigger.addEventListener("blur", stopAnimation);
    motionPreference.addEventListener("change", handleMotionChange);

    return () => {
      trigger.removeEventListener("pointerenter", handlePointerHover);
      trigger.removeEventListener("pointermove", handlePointerHover);
      trigger.removeEventListener("pointerleave", handlePointerLeave);
      trigger.removeEventListener("focus", handleFocus);
      trigger.removeEventListener("blur", stopAnimation);
      motionPreference.removeEventListener("change", handleMotionChange);
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [animateWithReducedMotion, runAnimation, stopAnimation]);

  return (
    <span ref={textRef} className={`scramble-live-text-shell ${className}`.trim()}>
      <span className="sr-only">{text}</span>
      <span className="scramble-live-text-measure" aria-hidden="true">
        {text}
      </span>
      <span className="scramble-live-text-display" aria-hidden="true">
        {display}
      </span>
    </span>
  );
}
