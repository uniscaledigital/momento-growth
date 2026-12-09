import { useEffect, useRef, useState } from "react";

const EMOJIS = ["👍", "❤️", "🔥", "👏", "🤯"] as const;
const STORAGE_KEY = "succeedo_reaction";

function loadReaction(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) || "";
  } catch {
    return "";
  }
}

export default function ReactionPicker() {
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState(loadReaction);
  const [celebrating, setCelebrating] = useState("");
  const timerRef = useRef<number | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const chooseReaction = (emoji: string) => {
    setPicked(emoji);
    setCelebrating(emoji);
    try {
      window.localStorage.setItem(STORAGE_KEY, emoji);
    } catch {
      // Ignore storage errors in restricted browsing contexts.
    }

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      if (listRef.current?.contains(document.activeElement)) {
        triggerRef.current?.focus();
      }
      setOpen(false);
      setCelebrating("");
      timerRef.current = null;
    }, 650);
  };

  const togglePicker = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setCelebrating("");
    setOpen((prev) => !prev);
  };

  return (
    <div className="reaction-wrap">
      <button
        ref={triggerRef}
        type="button"
        className={`reaction-trigger ${picked ? "picked" : ""}`}
        key={picked || "empty"}
        onClick={togglePicker}
        aria-label={open ? "Close reaction picker" : "Open reaction picker"}
        aria-expanded={open}
      >
        {picked || "☺"}
        <span>{picked ? "Thanks!" : "React"}</span>
      </button>
      {celebrating && (
        <span className="reaction-burst" key={celebrating} aria-hidden="true">
          {celebrating}
        </span>
      )}
      <div
        ref={listRef}
        className={`reactions ${open ? "reactions--open" : ""} ${celebrating ? "reactions--celebrating" : ""}`}
        aria-hidden={!open}
      >
        {EMOJIS.map((emoji, i) => (
          <button
            type="button"
            tabIndex={open ? 0 : -1}
            className={celebrating === emoji ? "reaction--selected" : ""}
            key={emoji}
            style={{ "--i": i } as React.CSSProperties}
            onClick={() => chooseReaction(emoji)}
            aria-label={`React ${emoji}`}
          >
            {emoji}
          </button>
        ))}
      </div>
    </div>
  );
}
