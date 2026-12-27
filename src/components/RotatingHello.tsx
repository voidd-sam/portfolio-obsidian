import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

type Greeting = { text: string; lang: string; dir: "ltr" | "rtl" };

// Order matters: the component loops through these forever.
const GREETINGS: Greeting[] = [
  { text: "Hello", lang: "en", dir: "ltr" },
  { text: "안녕하세요", lang: "ko", dir: "ltr" },
  { text: "مرحبا", lang: "ar", dir: "rtl" },
  { text: "こんにちは", lang: "ja", dir: "ltr" },
  { text: "नमस्ते", lang: "hi", dir: "ltr" },
  { text: "Bonjour", lang: "fr", dir: "ltr" },
  { text: "hallo", lang: "gr", dir: "ltr" },
  { text: "Ciao", lang: "it", dir: "ltr" },
  { text: "你好", lang: "cn", dir: "ltr" },
];

const HOLD_MS = 1500; // how long each word stays fully visible
const FADE_S = 0.45; // fade + slide duration (seconds)
const INTERVAL_MS = HOLD_MS + FADE_S * 1000;

export default function RotatingHello({
  className = "",
}: {
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  // Always starts at 0, so the first render is identical every time (no server/client mismatch)
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion) return undefined;
    const id = window.setInterval(() => {
      if (document.hidden) return; // pause while the tab is in the background
      setIndex((i) => (i + 1) % GREETINGS.length);
    }, INTERVAL_MS);
    return () => window.clearInterval(id); // cleared on unmount
  }, [reduceMotion]);

  // "Reduce motion" is on: a plain, static word
  if (reduceMotion) {
    return <span className={className}>Hello</span>;
  }

  const current = GREETINGS[index];

  return (
    <span className={`relative inline-grid align-baseline ${className}`}>
      {/* Screen readers hear this once; the changing words below are hidden from them */}
      <span className="sr-only">Hello</span>

      {/* Invisible copies of every word sit in the same grid cell, so the box is always as wide as
          the longest word and the text around it never jumps. */}
      {GREETINGS.map((g) => (
        <span
          key={g.text}
          aria-hidden="true"
          lang={g.lang}
          dir={g.dir}
          className="invisible col-start-1 row-start-1 justify-self-center whitespace-nowrap"
        >
          {g.text}
        </span>
      ))}

      {/* The visible word: fades out and in with a very slight upward movement */}
      <AnimatePresence initial={false}>
        <motion.span
          key={current.text}
          aria-hidden="true"
          lang={current.lang}
          dir={current.dir}
          className="col-start-1 row-start-1 justify-self-center whitespace-nowrap"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: FADE_S, ease: "easeOut" }}
        >
          {current.text}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
