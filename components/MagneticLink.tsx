"use client";

import { useRef } from "react";

const PULL = 0.22;

/** A link that leans slightly toward the mouse. Touch and reduced motion leave it still. */
export function MagneticLink(props: React.ComponentProps<"a">) {
  const ref = useRef<HTMLSpanElement>(null);

  function move(e: React.PointerEvent) {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // The wrapper stays put, so the measurement doesn't chase the moving button.
    const box = el.getBoundingClientRect();
    const x = (e.clientX - box.left - box.width / 2) * PULL;
    const y = (e.clientY - box.top - box.height / 2) * PULL;
    (el.firstElementChild as HTMLElement).style.translate = `${x}px ${y}px`;
  }

  function reset() {
    (ref.current?.firstElementChild as HTMLElement).style.translate = "";
  }

  return (
    <span className="magnet" ref={ref} onPointerMove={move} onPointerLeave={reset}>
      <a {...props} />
    </span>
  );
}
