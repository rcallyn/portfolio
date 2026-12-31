"use client";

import { useEffect, useId, useState } from "react";
import { lastCycle, notes, occupant, program, stages } from "@/lib/pipeline";

const CYCLE_MS = 2600;
const cycles = Array.from({ length: lastCycle }, (_, i) => i + 1);

export function Pipeline() {
  const name = useId();
  const [cycle, setCycle] = useState(4);
  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(false);
  const note = notes[cycle];

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      if (cycle === lastCycle) setPlaying(false);
      else setCycle(cycle + 1);
    }, CYCLE_MS);
    return () => clearTimeout(timer);
  }, [playing, cycle]);

  function togglePlay() {
    if (playing) {
      setPlaying(false);
      setPaused(true);
      return;
    }
    // Resume after a pause; otherwise run the whole sequence from the start.
    if (!paused || cycle === lastCycle) setCycle(1);
    setPaused(false);
    setPlaying(true);
  }

  function pick(c: number) {
    setPlaying(false);
    setPaused(false);
    setCycle(c);
  }

  return (
    <div className="pipe" role="group" aria-label="Pipeline demo">
      <div className="pipe-scroll" tabIndex={0} role="region" aria-label="Pipeline stages">
        <div className="pipe-grid">
          {stages.map((stage, s) => {
            const i = occupant(cycle, s);
            const role =
              note.forwardFrom === s ? "source" : note.forwardFrom && s === 2 ? "target" : "";
            return (
              <div key={stage} className={`pipe-stage ${role}`}>
                <span className="pipe-name">{stage}</span>
                <span className={`pipe-inst ${i === null ? "empty" : ""}`}>
                  {i === null ? "empty" : program[i]}
                </span>
              </div>
            );
          })}
          <div
            className={`pipe-wire ${note.forwardFrom ? `from-${note.forwardFrom}` : "off"}`}
            aria-hidden="true"
          >
            <span>$3 = B00000BB</span>
          </div>
        </div>
      </div>
      <p className="pipe-note" aria-live="polite">
        {note.text}
      </p>
      <div className="pipe-controls">
        <button type="button" className={`play ${playing ? "on" : ""}`} onClick={togglePlay}>
          <span
            className="play-fill"
            style={{ transform: `scaleX(${playing ? cycle / lastCycle : 0})` }}
            aria-hidden="true"
          />
          <span className="play-label">{playing ? "Pause" : paused ? "Resume" : "Play"}</span>
        </button>
        <fieldset className="pills">
          <legend>Clock cycle</legend>
          <span
            className="pill"
            style={{ transform: `translateX(${(cycle - 1) * 100}%)` }}
            aria-hidden="true"
          />
          {cycles.map((c) => (
            <label key={c}>
              <input
                type="radio"
                name={name}
                value={c}
                checked={c === cycle}
                onChange={() => pick(c)}
              />
              <span>{c}</span>
            </label>
          ))}
        </fieldset>
      </div>
    </div>
  );
}
