"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { describeFlow, flowCount, middles, results, triggers, type FlowPart } from "@/data/flows";
import { useStepper } from "./useStepper";

const COLUMNS = [
  { title: "When this happens", parts: triggers },
  { title: "Do this", parts: middles },
  { title: "Then finish with", parts: results },
];

export default function FlowBuilder() {
  const [picked, setPicked] = useState([0, 0, 0]);
  // Until the visitor chooses something, each loop shows the next combination.
  const [touring, setTouring] = useState(true);
  const chosen = COLUMNS.map((c, i) => c.parts[picked[i]]);
  const { ref, step, playing, toggle, setPlaying, setStep } = useStepper<HTMLDivElement>(4, "flow");

  useEffect(() => {
    if (step !== 0 || !touring) return;
    setPicked(([a, b, c]) => [(a + 1) % triggers.length, (b + 1) % middles.length, (c + 3) % results.length]);
  }, [step, touring]);

  const restart = (next: number[]) => {
    setTouring(false);
    setPicked(next);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setStep(still ? 4 : 0);
    setPlaying(!still);
  };

  const shuffle = () => restart(COLUMNS.map((c) => Math.floor(Math.random() * c.parts.length)));

  return (
    <div className="flow-builder">
      <div className="flow-stage" ref={ref}>
        <div className="flow-track" aria-hidden="true">
          {chosen.map((part, i) => (
            <FlowNode key={i} part={part} on={step >= i + 1} now={step === i + 1} last={i === 2} />
          ))}
        </div>
        <p className="flow-sentence">{describeFlow(chosen[0], chosen[1], chosen[2])}</p>
        <div className="flow-actions">
          <button type="button" className="btn btn-primary" onClick={shuffle}>
            Show another flow
          </button>
          <button type="button" className="btn btn-outline" onClick={toggle}>
            {playing ? "Pause" : "Play"}
          </button>
          <span>{flowCount} combinations from these parts</span>
        </div>
      </div>

      <div className="flow-pickers">
        {COLUMNS.map((col, c) => (
          <fieldset key={col.title}>
            <legend>{col.title}</legend>
            {col.parts.map((part, i) => (
              <label key={part.id} style={{ "--tone": part.color } as CSSProperties}>
                <input
                  type="radio"
                  name={`flow-${c}`}
                  checked={picked[c] === i}
                  onChange={() => restart(picked.map((p, k) => (k === c ? i : p)))}
                />
                <span>
                  <b>{part.label}</b>
                  <small>{part.app}</small>
                </span>
              </label>
            ))}
          </fieldset>
        ))}
      </div>
    </div>
  );
}

function FlowNode({ part, on, now, last }: { part: FlowPart; on: boolean; now: boolean; last: boolean }) {
  return (
    <>
      <div className={`flow-node${on ? " on" : ""}${now ? " now" : ""}`} style={{ "--tone": part.color } as CSSProperties}>
        <small>{part.app}</small>
        <b>{part.label}</b>
      </div>
      {last ? null : (
        <div className={`flow-wire${on ? " on" : ""}`}>
          <i />
        </div>
      )}
    </>
  );
}
