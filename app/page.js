import ProgramCard from "@/components/ProgramCard";
import { programs, site } from "@/data/programs";

export default function Home() {
  return (
    <>
      <section className="hero">
        <p className="hello fade-up">{site.course}</p>
        <h1 className="fade-up delay-1">
          <span>Java</span> Lab Programs
        </h1>
        <p className="summary fade-up delay-2">{site.tagline}</p>
        <p className="by fade-up delay-2">By {site.owner}</p>
        <div className="btn-row fade-up delay-3">
          <a href="#programs" className="btn btn-primary">View Programs</a>
        </div>
      </section>

      <p className="hint fade-up delay-3">
        Open any program, then press <kbd>Ctrl</kbd> + <kbd>Alt</kbd> to copy the whole code.
      </p>

      <section id="programs">
        <h2 className="page-title">Programs ({programs.length})</h2>
        <p className="page-sub">Click a program to open its code.</p>
        <div className="grid">
          {programs.map((p, i) => (
            <ProgramCard key={p.slug} program={p} delay={i * 0.06} />
          ))}
        </div>
      </section>
    </>
  );
}
