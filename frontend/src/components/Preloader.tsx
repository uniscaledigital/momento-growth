import { useEffect, useState } from "react";
import BrandLogo from "./BrandLogo";

const GREETINGS = [
  { text: "Create.", accent: true },
  { text: "Stand out.", accent: true },
  { text: "Be remembered.", accent: true },
  { text: "MOMENTO GROWTH", accent: false },
] as const;

export default function Preloader({ onDone }: { onDone: () => void }) {
  const [index, setIndex] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      onDone();
      return;
    }

    const timers: number[] = [];
    GREETINGS.forEach((_, step) => {
      if (step === 0) return;
      timers.push(window.setTimeout(() => setIndex(step), step * 480));
    });

    const totalMs = GREETINGS.length * 480 + 260;
    timers.push(window.setTimeout(() => setExiting(true), totalMs));
    timers.push(window.setTimeout(onDone, totalMs + 520));

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [onDone]);

  const current = GREETINGS[index];
  const isLogoStep = index === GREETINGS.length - 1;

  return (
    <div
      className={`preloader ${exiting ? "preloader--exit" : ""}`}
      role="status"
      aria-label="Loading Momento Growth"
    >
      <div
        className={`preloader-word ${current.accent ? "is-accent" : "is-brand preloader-word--logo"}`}
        key={current.text}
      >
        {isLogoStep ? (
          <BrandLogo variant="preloader" />
        ) : (
          <>
            <span className="preloader-dot" aria-hidden="true" />
            <span>{current.text}</span>
          </>
        )}
      </div>
    </div>
  );
}
