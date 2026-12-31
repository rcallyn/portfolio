"use client";

import { useEffect, useRef, useState } from "react";

// Illustrative signals: the vocal is identical in both channels, the instruments are not.
const W = 600;
const H = 96;
const N = 300;
const T = 2 * Math.PI;
const vocal = (x: number) => 0.42 * Math.sin(T * 3 * x) * (0.65 + 0.35 * Math.sin(T * x));
const guitar = (x: number) => 0.26 * Math.sin(T * 17 * x);
const keys = (x: number) => 0.24 * Math.sin(T * 11 * x + 1);
const left = (x: number) => vocal(x) + guitar(x);
const right = (x: number) => vocal(x) + keys(x);

function trace(f: (x: number) => number) {
  let d = "";
  for (let i = 0; i <= N; i++) {
    const x = i / N;
    d += `${i ? "L" : "M"}${(x * W).toFixed(1)} ${(H / 2 - f(x) * H * 0.62).toFixed(1)}`;
  }
  return d;
}

function Lane({ label, signal, voice }: { label: string; signal: string; voice: string }) {
  return (
    <div className="lane">
      <span>{label}</span>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
        <path className="signal" d={signal} />
        <path className="voice" d={voice} />
      </svg>
    </div>
  );
}

const leftTrace = trace(left);
const rightTrace = trace(right);
const voiceTrace = trace(vocal);

export function KaraokeSwitch() {
  const [on, setOn] = useState(false);
  // 1 adds the right channel, -1 subtracts it.
  const [mix, setMix] = useState(1);
  const mixRef = useRef(1);

  useEffect(() => {
    const from = mixRef.current;
    const to = on ? -1 : 1;
    if (from === to) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    let frame = requestAnimationFrame(function step(now) {
      const t = still ? 1 : Math.min(1, Math.max(0, (now - start) / 450));
      const eased = 1 - (1 - t) ** 3;
      mixRef.current = t === 1 ? to : from + (to - from) * eased;
      setMix(mixRef.current);
      if (t < 1) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [on]);

  return (
    <div className="pipe karaoke" role="group" aria-label="Karaoke switch demo">
      <button
        type="button"
        role="switch"
        aria-checked={on}
        className="switch"
        onClick={() => setOn(!on)}
      >
        <span className="switch-track" aria-hidden="true">
          <span className="switch-thumb" />
        </span>
        Karaoke mode
      </button>
      <div className="lanes">
        <Lane label="Left" signal={leftTrace} voice={voiceTrace} />
        <Lane label="Right" signal={rightTrace} voice={voiceTrace} />
        <Lane
          label="Output"
          signal={trace((x) => (left(x) + mix * right(x)) / 2)}
          voice={trace((x) => (vocal(x) * (1 + mix)) / 2)}
        />
      </div>
      <p className="pipe-note" aria-live="polite">
        {on
          ? "The right channel is subtracted from the left. The vocal, in gold, is the same in both, so it cancels. The instruments differ, so they stay."
          : "The two channels are added together, so the vocal, in gold, comes through along with the instruments."}
      </p>
    </div>
  );
}
