"use client";

import { useEffect, useRef } from "react";

/** Moves its content slightly slower than the page while it is in view. */
export default function Parallax({
  children,
  className = "",
  distance = 90,
}: {
  children: React.ReactNode;
  className?: string;
  /** Maximum shift in pixels on desktop; halved on smaller screens. */
  distance?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // The outer element is measured and the inner one moved, so the shift never feeds back.
    const outer = ref.current;
    const inner = outer?.firstElementChild as HTMLElement | null | undefined;
    if (!outer || !inner || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const { top, height } = outer.getBoundingClientRect();
      // -1 when just above the screen, 0 when centered, 1 when just below.
      const progress = (top + height / 2 - window.innerHeight / 2) / ((window.innerHeight + height) / 2);
      // Stacked layouts have less room around the image.
      const range = window.innerWidth >= 1024 ? distance : distance / 2;
      const shift = Math.max(-1, Math.min(1, progress)) * range;
      inner.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [distance]);

  return (
    <div ref={ref} className={className}>
      <div>{children}</div>
    </div>
  );
}
