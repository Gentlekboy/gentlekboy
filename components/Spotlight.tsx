"use client";

import { useEffect, useRef } from "react";

/** Soft amber glow that follows the pointer (desktop pointers only). */
export default function Spotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;

    const onMove = (e: PointerEvent) => {
      el.style.setProperty("--x", `${e.clientX}px`);
      el.style.setProperty("--y", `${e.clientY}px`);
      el.style.opacity = "1";
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 opacity-0 transition-opacity duration-[var(--duration-base)]"
      style={{
        background:
          "radial-gradient(600px circle at var(--x, 50%) var(--y, 50%), var(--spotlight), transparent 80%)",
      }}
    />
  );
}
