"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";

export function ContactMenu() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      location.href = `mailto:${site.email}`;
    }
  }

  return (
    <div
      className="menu"
      ref={root}
      onBlur={(e) => {
        if (e.relatedTarget && !root.current?.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        type="button"
        ref={button}
        aria-expanded={open}
        aria-controls="contact-menu"
        onClick={() => setOpen(!open)}
      >
        Contact
      </button>
      <div id="contact-menu" className={`menu-panel ${open ? "open" : ""}`}>
        <a href={`mailto:${site.email}`}>Email me</a>
        <button type="button" onClick={copy}>
          <span aria-live="polite">{copied ? "Copied" : "Copy email address"}</span>
        </button>
        <a href={site.linkedin}>LinkedIn</a>
        <a href={site.github}>GitHub</a>
      </div>
    </div>
  );
}
