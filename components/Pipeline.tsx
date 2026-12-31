"use client";

import { useState } from "react";
import { lastCycle, notes, occupant, program, stages } from "@/lib/pipeline";

export function Pipeline() {
  const [cycle, setCycle] = useState(4);
  const note = notes[cycle];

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
        <button type="button" onClick={() => setCycle((c) => c - 1)} disabled={cycle === 1}>
          Back
        </button>
        <button
          type="button"
          className="primary"
          onClick={() => setCycle((c) => (c === lastCycle ? 1 : c + 1))}
        >
          {cycle === lastCycle ? "Start over" : "Next cycle"}
        </button>
        <span className="pipe-count">
          Cycle {cycle} of {lastCycle}
        </span>
      </div>
    </div>
  );
}
