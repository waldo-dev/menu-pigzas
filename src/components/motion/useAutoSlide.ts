"use client";

import { useEffect, useState } from "react";

export function useAutoSlide(count: number, milliseconds: number) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (paused || hovered || focused || count < 2) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = window.setInterval(() => {
      if (!motion.matches && !document.hidden) setIndex((current) => (current + 1) % count);
    }, milliseconds);
    return () => window.clearInterval(timer);
  }, [count, focused, hovered, index, milliseconds, paused]);

  return {
    index,
    setIndex,
    step: (direction: number) => setIndex((current) => (current + direction + count) % count),
    paused,
    togglePause: () => setPaused((value) => !value),
    interaction: {
      onMouseEnter: () => setHovered(true),
      onMouseLeave: () => setHovered(false),
      onFocusCapture: () => setFocused(true),
      onBlurCapture: (event: React.FocusEvent<HTMLElement>) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      },
    },
  };
}
