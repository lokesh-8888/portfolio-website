import Contact from "@/components/contact";
import RouteMap from "@/components/route-map";
import ThemeToggle from "@/components/theme-toggle";
import {
  carwashRoles, certifications, history, moreProjects, researchStages, skills,
} from "@/lib/portfolio-data";

export default function Home() {
  return (
    <>
      <header className="bar">
        <a href="#top" className="mark">Pinapaka Lokesh</a>
        <nav aria-label="Sections">
          <a href="#work">Internship</a>
          <a href="#research">Research</a>
          <a href="#background">Background</a>
          <a href="#contact">Contact</a>
        </nav>
        <ThemeToggle />
      </header>

      <main id="top">
        <section className="intro">
          <h1>Pinapaka Lokesh</h1>
          <p>
            I build backend systems and AI applications. Computer science student at SRM
            University-AP, graduating 2027. Pick a station to see a project.
          </p>
          <p className="links">
            <a href="/resume.pdf" target="_blank">Open résumé</a>
            <a href="#contact">Get in touch</a>
          </p>
        </section>

        <RouteMap />

        <ul className="more">
          {moreProjects.map((p) => (
            <li key={p.name}>
              <a href={p.code} target="_blank" rel="noreferrer">{p.name}</a>
              <span>{p.about}</span>
            </li>
          ))}
        </ul>

        <section id="work" className="work">
          <h2>Data Strive Labs</h2>
          <p className="when">Intern, contract basis. September to December 2026.</p>
          <p className="lede">
            I built a car wash app that replaces an owner&rsquo;s memory with a record of every
            wash, invoice and payment for 300+ customers.
          </p>
          <dl className="roles">
            {carwashRoles.map((r) => (
              <div key={r.who}>
                <dt>{r.who}</dt>
                <dd>{r.does}</dd>
              </div>
            ))}
          </dl>
          <p>
            The first version ran on Google Apps Script and Sheets. The second moved to Cloudflare
            Workers, D1 and R2, with each owner&rsquo;s data kept separate. Payments are never
            edited: a mistake is corrected by adding a reversing entry.
          </p>
        </section>

        <section id="research" className="research">
          <h2>Brain tumor detection from MRI</h2>
          <p className="when">Research at SRM University-AP, May 2026 to present.</p>
          <p className="lede">
            I am designing a deep learning model from scratch to detect and classify brain tumors,
            aiming for reliable early-stage detection.
          </p>
          <ol className="stages">
            {researchStages.map((s) => (
              <li key={s.name}>
                <strong>{s.name}</strong>
                <span>{s.detail}</span>
              </li>
            ))}
          </ol>
        </section>

        <section id="background" className="background">
          <h2>Background</h2>
          <div className="history">
            {history.map((h) => (
              <article key={h.title}>
                <p className="when">{h.when}</p>
                <div>
                  <h3>{h.title}</h3>
                  <p>{h.where}. {h.what}</p>
                </div>
              </article>
            ))}
          </div>
          <h3>Certifications</h3>
          <ul className="certs">
            {certifications.map((c) => (
              <li key={c.title}>
                <a href={c.url} target="_blank" rel="noreferrer">{c.title}</a>
                <span>{c.date}</span>
              </li>
            ))}
          </ul>
          <h3>Skills</h3>
          <dl className="skills">
            {skills.map(([group, list]) => (
              <div key={group}>
                <dt>{group}</dt>
                <dd>{list}</dd>
              </div>
            ))}
          </dl>
        </section>

        <Contact />
      </main>

      <footer>Pinapaka Lokesh, Andhra Pradesh, India</footer>
    </>
  );
}
