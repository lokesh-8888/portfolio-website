import { projects, type Line } from "@/lib/portfolio-data";

/** Expandable list of one discipline's projects. A project in two disciplines shows in both. */
export default function Projects({ line, skip = [] }: { line: Line; skip?: string[] }) {
  return (
    <div className="projects">
      {projects
        .filter((p) => p.lines.includes(line) && !skip.includes(p.id))
        .map((p) => (
          <details key={p.id} name={line}>
            <summary>{p.name}</summary>
            <p>{p.summary}</p>
            <ul className="chips">
              {p.tags.map((t) => <li key={t}>{t}</li>)}
            </ul>
            <p className="links">
              {p.note && <span>{p.note}</span>}
              {p.code && <a href={p.code} target="_blank" rel="noreferrer">Read the code</a>}
              {p.demo && <a href={p.demo} target="_blank" rel="noreferrer">Open the live demo</a>}
            </p>
          </details>
        ))}
    </div>
  );
}
