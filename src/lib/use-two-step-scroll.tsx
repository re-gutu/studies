"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const THRESHOLD = 80; // px of scrolling needed to switch
const GESTURE_GAP = 200; // ms of quiet before a new wheel gesture
export const DURATION = 700; // ms

type Position = "intro" | "index";

export function useTwoStepScroll(enabled: boolean) {
  const rootRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const indexRef = useRef<HTMLDivElement>(null);

  const [position, setPosition] = useState<Position>("intro");
  const [introHeight, setIntroHeight] = useState(0);
  const positionRef = useRef<Position>("intro");
  const lockedUntil = useRef(0);

  const goTo = useCallback((next: Position) => {
    if (positionRef.current === next) return;
    positionRef.current = next;
    lockedUntil.current = performance.now() + DURATION;
    setPosition(next);
  }, []);

  useEffect(() => {
    const intro = introRef.current;
    if (!intro) return;
    const observer = new ResizeObserver(() =>
      setIntroHeight(intro.offsetHeight),
    );
    observer.observe(intro);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const index = indexRef.current;
    if (!enabled || !root || !index) return;

    const isLocked = () => performance.now() < lockedUntil.current;
    // True if nothing between the target and the index wrapper is scrolled down
    const atTop = (target: EventTarget | null) => {
      let el = target instanceof Element ? target : null;
      while (el && root.contains(el)) {
        if (el.scrollTop > 0) return false;
        el = el.parentElement;
      }
      return true;
    };

    // Wheel and trackpad
    let distance = 0;
    let lastWheel = -Infinity;
    let startedAtTop = false;
    let swallow = false; // ignores leftover momentum after a snap

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return; // pinch zoom

      if (e.timeStamp - lastWheel > GESTURE_GAP) {
        distance = 0;
        swallow = false;
        startedAtTop = atTop(e.target);
      }
      lastWheel = e.timeStamp;

      if (swallow || isLocked()) {
        e.preventDefault();
        return;
      }

      const delta = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;

      if (positionRef.current === "intro") {
        e.preventDefault();
        distance = Math.max(0, distance + delta);
        if (distance >= THRESHOLD) {
          swallow = true;
          goTo("index");
        }
      } else if (startedAtTop && atTop(e.target) && delta < 0) {
        e.preventDefault();
        distance -= delta;
        if (distance >= THRESHOLD) {
          swallow = true;
          goTo("intro");
        }
      } else {
        distance = 0;
      }
    };

    // Touch
    let startY = 0;
    let touchStartedAtTop = false;
    let touchDone = false;

    const onTouchStart = (e: TouchEvent) => {
      startY = e.touches[0].clientY;
      touchStartedAtTop = atTop(e.target);
      touchDone = false;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 1) return;
      const delta = startY - e.touches[0].clientY;

      if (touchDone || isLocked()) {
        e.preventDefault();
      } else if (positionRef.current === "intro") {
        e.preventDefault();
        if (delta >= THRESHOLD) {
          touchDone = true;
          goTo("index");
        }
      } else if (touchStartedAtTop && delta < 0) {
        e.preventDefault();
        if (-delta >= THRESHOLD) {
          touchDone = true;
          goTo("intro");
        }
      }
    };

    // Keyboard events don't point at a scroller, so check everything in the index
    const allAtTop = () =>
      [index, ...index.querySelectorAll("*")].every((el) => el.scrollTop <= 0);

    // Keyboard
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.closest("input, textarea, select, button, a, [contenteditable]")
      )
        return;

      const down =
        ["ArrowDown", "PageDown", " "].includes(e.key) && !e.shiftKey;
      const up =
        ["ArrowUp", "PageUp"].includes(e.key) || (e.key === " " && e.shiftKey);

      if (positionRef.current === "intro" && down) {
        e.preventDefault();
        goTo("index");
      } else if (positionRef.current === "index" && up && allAtTop()) {
        e.preventDefault();
        goTo("intro");
      }
    };

    root.addEventListener("wheel", onWheel, { passive: false });
    root.addEventListener("touchstart", onTouchStart, { passive: true });
    root.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      root.removeEventListener("wheel", onWheel);
      root.removeEventListener("touchstart", onTouchStart);
      root.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [enabled, goTo]);

  return { rootRef, introRef, indexRef, position, introHeight, goTo };
}
