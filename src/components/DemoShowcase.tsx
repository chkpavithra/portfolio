"use client";

import { useState, type CSSProperties } from "react";
import { demos, type DemoId } from "@/data/demos";
import { scenes } from "./scenes";
import { useStepper } from "./useStepper";

/** Plays the sample projects. Pass `ids` to show only some of them. */
export default function DemoShowcase({ ids }: { ids?: DemoId[] }) {
  const list = ids ? demos.filter((d) => ids.includes(d.id)) : demos;
  const [id, setId] = useState(list[0].id);
  const demo = list.find((d) => d.id === id) ?? list[0];
  const { ref, step, playing, toggle, goTo } = useStepper<HTMLDivElement>(demo.steps.length, demo.id);
  const Scene = scenes[demo.id];

  return (
    <div className="showcase">
      <ul className="demo-list" aria-label="Sample projects">
        {list.map((d) => (
          <li key={d.id}>
            <button type="button" aria-pressed={d.id === demo.id} onClick={() => setId(d.id)} style={{ "--tone": d.color } as CSSProperties}>
              <span>{d.product}</span>
              <b>{d.title}</b>
              <p>{d.summary}</p>
            </button>
          </li>
        ))}
      </ul>

      <div className="demo-player" ref={ref} style={{ "--tone": demo.color } as CSSProperties}>
        <div className="stage" key={demo.id} role="img" aria-label={`Animation: ${demo.title}. ${demo.steps.join(". ")}.`}>
          <div className="stage-inner" aria-hidden="true">
            <Scene step={step} />
          </div>
        </div>
        <div className="demo-bar">
          <button type="button" className="demo-play" onClick={toggle} aria-label={playing ? "Pause animation" : "Play animation"}>
            <svg viewBox="0 0 20 20" aria-hidden="true">
              {playing ? <path d="M6 4h3v12H6zM11 4h3v12h-3z" /> : <path d="M6 3.5v13l10-6.5z" />}
            </svg>
          </button>
          <p className="demo-caption">{demo.steps[Math.max(step, 1) - 1]}</p>
          <span className="demo-note">Sample, made-up data</span>
        </div>
        <ol className="demo-steps">
          {demo.steps.map((s, i) => (
            <li key={s}>
              <button type="button" className={i < step ? "on" : ""} onClick={() => goTo(i + 1)} aria-label={`Step ${i + 1}: ${s}`} />
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
