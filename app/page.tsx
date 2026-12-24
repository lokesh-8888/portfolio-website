import Contact from "@/components/contact";
import Projects from "@/components/projects";
import Scene from "@/components/scene";
import {
  carwashRoles, certifications, history, moreProjects, researchStages, skills,
} from "@/lib/portfolio-data";

export default function Home() {
  return (
    <>
      <Scene />
      <header className="bar">
        <a href="#top" className="mark">Lokesh</a>
        <nav aria-label="Sections">
          <a href="#research">Research</a>
          <a href="#work">Internship</a>
          <a href="#projects">Projects</a>
          <a href="#background">Background</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section id="top" className="hero left-text" data-shape="brain" data-side="right">
          <div className="copy">
            <h1>Pinapaka Lokesh</h1>
            <p className="lede">
              I teach machines to read brain scans, and build the backends that keep real
              businesses running.
            </p>
            <p className="actions">
              <a href="#research" className="button">See what I build</a>
              <a href="/resume.pdf" target="_blank">Open résumé</a>
            </p>
          </div>
        </section>

        <section id="research" className="right-text" data-shape="lesion" data-side="left">
          <div className="copy panel">
            <h2>Finding tumors in MRI scans</h2>
            <p className="meta">Research at SRM University-AP, May 2026 to present</p>
            <p>
              I am designing a deep learning model from scratch to detect and classify brain
              tumors, aiming for reliable early-stage detection.
            </p>
            <ol className="stages">
              {researchStages.map((s) => (
                <li key={s.name}><strong>{s.name}</strong><span>{s.detail}</span></li>
              ))}
            </ol>
            <p className="meta">The 3D brain and its red region are an illustration, not a model result.</p>
          </div>
        </section>

        <section id="work" className="left-text" data-shape="car" data-side="right">
          <div className="copy panel">
            <h2>A car wash that remembers every wash</h2>
            <p className="meta">Data Strive Labs, intern on contract, September to December 2026</p>
            <p>
              I built an app that replaces an owner&rsquo;s memory with a record of every wash,
              invoice and payment for 300+ customers.
            </p>
            <dl className="roles">
              {carwashRoles.map((r) => (
                <div key={r.who}><dt>{r.who}</dt><dd>{r.does}</dd></div>
              ))}
            </dl>
            <p className="meta">
              Version one ran on Google Apps Script and Sheets. Version two moved to Cloudflare
              Workers, D1 and R2.
            </p>
          </div>
        </section>

        <section id="projects" className="right-text" data-shape="network" data-side="left">
          <div className="copy panel">
            <h2>AI that cites its sources</h2>
            <p>Assistants that look things up before they answer.</p>
            <Projects line="ai" />
          </div>
        </section>

        <section className="left-text" data-shape="stack" data-side="right">
          <div className="copy panel">
            <h2>Backends that hold up</h2>
            <p>Queues, ledgers, payments and access control.</p>
            <Projects line="backend" skip={["carwash"]} />
            <ul className="more">
              {moreProjects.map((p) => (
                <li key={p.name}>
                  <a href={p.code} target="_blank" rel="noreferrer">{p.name}</a>
                  <span>{p.about}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="right-text" data-shape="wave" data-side="left">
          <div className="copy panel">
            <h2>Signals in noisy data</h2>
            <p>From fake voices to disease outbreaks and warehouse pipelines.</p>
            <Projects line="data" skip={["brain"]} />
          </div>
        </section>

        <section id="background" className="left-text" data-shape="knot" data-side="right">
          <div className="copy panel">
            <h2>Background</h2>
            {history.map((h) => (
              <article key={h.title}>
                <h3>{h.title}</h3>
                <p className="meta">{h.where}, {h.when}</p>
                <p>{h.what}</p>
              </article>
            ))}
            <h3>Certifications</h3>
            <ul className="more">
              {certifications.map((c) => (
                <li key={c.title}>
                  <a href={c.url} target="_blank" rel="noreferrer">{c.title}</a>
                  <span>{c.date}</span>
                </li>
              ))}
            </ul>
            <h3>Skills</h3>
            <dl className="roles">
              {skills.map(([group, list]) => (
                <div key={group}><dt>{group}</dt><dd>{list}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        <div className="finale" data-shape="hello" data-side="top">
          <Contact />
        </div>
      </main>
    </>
  );
}
