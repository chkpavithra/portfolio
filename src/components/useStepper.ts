"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const STEP_MS = 1900;
const HOLD_MS = 3600;

const prefersStill = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Counts 0..last on a loop while `ref` is on screen. Visitors who ask for reduced
 * motion start on the finished picture and can still press play.
 */
export function useStepper<T extends HTMLElement>(last: number, resetKey: string) {
  const ref = useRef<T>(null);
  // The static HTML and the no-JavaScript page show the finished picture.
  const [step, setStep] = useState(last);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const still = prefersStill();
    setStep(still ? last : 0);
    setPlaying(!still);
  }, [last, resetKey]);

  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.35 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !visible) return;
    const wait = step === 0 ? 350 : step === last ? HOLD_MS : STEP_MS;
    const timer = setTimeout(() => setStep(step === last ? 0 : step + 1), wait);
    return () => clearTimeout(timer);
  }, [playing, visible, step, last]);

  const toggle = useCallback(() => {
    if (!playing && step === last) setStep(0);
    setPlaying(!playing);
  }, [playing, step, last]);

  const goTo = useCallback((next: number) => {
    setPlaying(false);
    setStep(next);
  }, []);

  return { ref, step, playing, toggle, goTo, setPlaying, setStep };
}
