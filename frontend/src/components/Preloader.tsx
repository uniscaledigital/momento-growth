import { useEffect, useState } from "react";

const GREETINGS = [
  { text: "నమస్కారం", accent: true },
  { text: "Bonjour", accent: true },
  { text: "Hello", accent: true },
  { text: "Succeedo.", accent: false },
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

    const totalMs = GREETINGS.length * 480 + 220;
    timers.push(window.setTimeout(() => setExiting(true), totalMs));
    timers.push(window.setTimeout(onDone, totalMs + 520));

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [onDone]);

  const current = GREETINGS[index];

  return (
    <div
      className={`preloader ${exiting ? "preloader--exit" : ""}`}
      role="status"
      aria-label="Loading Succeedo"
    >
      <div className={`preloader-word ${current.accent ? "is-accent" : "is-brand"}`} key={current.text}>
        <span className="preloader-dot" aria-hidden="true" />
        <span>{current.text}</span>
      </div>
    </div>
  );
}
