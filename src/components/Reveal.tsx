"use client";

import { useEffect } from "react";

const TARGETS = ".section-inner > *, .kpi-card, .chart-block, .role-work";

/** Lets each block rise into place the first time it is scrolled to. Without JavaScript everything is simply there. */
export default function Reveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("shown");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    for (const el of document.querySelectorAll<HTMLElement>(TARGETS)) {
      // Anything already on screen stays as it is, so nothing blinks on load.
      if (el.getBoundingClientRect().top < window.innerHeight) continue;
      el.classList.add("rise");
      io.observe(el);
    }
    return () => io.disconnect();
  }, []);
  return null;
}
