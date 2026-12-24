"use client";

import { useState } from "react";
import { lines, projects, type Line } from "@/lib/portfolio-data";

const tracks: Record<Line, string> = {
  backend: "M30 80 H300 L366 146 H440 L506 80 H970",
  ai: "M30 220 H300 L366 154 H440 L506 220 H634 L708 294 H766 L840 220 H970",
  data: "M30 360 H634 L708 286 H766 L840 360 H970",
};
const order = Object.keys(lines) as Line[];

export default function RouteMap() {
  const [id, setId] = useState("carwash");
  const current = projects.find((p) => p.id === id)!;

  return (
    <div className="routes">
      <ul className="key">
        {order.map((l) => (
          <li key={l} className={`line-${l}`}>{lines[l]}</li>
        ))}
      </ul>

      <div className="map">
        <svg viewBox="0 0 1000 440" aria-hidden="true">
          {order.map((l) => (
            <path key={l} d={tracks[l]} className={`track line-${l}`} />
          ))}
        </svg>
        {projects.map((p) => (
          <button
            key={p.id}
            type="button"
            className={`station line-${p.lines[0]}${p.lines.length > 1 ? " interchange" : ""}`}
            style={{ left: `${p.at[0] / 10}%`, top: `${p.at[1] / 4.4}%` }}
            aria-pressed={p.id === id}
            onClick={() => setId(p.id)}
          >
            <span>{p.short}</span>
          </button>
        ))}
      </div>

      {/* Narrow screens: each line as a vertical strip */}
      <div className="strips">
        {order.map((l) => (
          <div key={l} className={`strip line-${l}`}>
            <h3>{lines[l]}</h3>
            {projects.filter((p) => p.lines.includes(l)).map((p) => (
              <div key={p.id}>
                <button type="button" aria-expanded={p.id === id} onClick={() => setId(p.id)}>
                  {p.name}
                </button>
                {p.id === id && <Detail id={p.id} />}
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="board" aria-live="polite">
        <Detail id={current.id} heading />
      </div>
    </div>
  );
}

function Detail({ id, heading }: { id: string; heading?: boolean }) {
  const p = projects.find((x) => x.id === id)!;
  return (
    <div className="detail">
      {heading && <h3>{p.name}</h3>}
      <p>{p.summary}</p>
      <p className="tags">{p.tags.join(", ")}</p>
      <p className="links">
        {p.note && <span>{p.note}</span>}
        {p.code && <a href={p.code} target="_blank" rel="noreferrer">Read the code</a>}
        {p.demo && <a href={p.demo} target="_blank" rel="noreferrer">Open the live demo</a>}
        {p.id === "carwash" && <a href="#work">How it works</a>}
        {p.id === "brain" && <a href="#research">About the research</a>}
      </p>
    </div>
  );
}
