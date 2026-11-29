import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import CodeBlock from "@/components/CodeBlock";
import { programs, getProgram } from "@/data/programs";
import { readProgramText } from "@/lib/files";

export const dynamicParams = false;

export function generateStaticParams() {
  return programs.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getProgram(slug);
  return { title: p ? `${p.title} | Java Lab` : "Java Lab" };
}

export default async function ProgramPage({ params }) {
  const { slug } = await params;
  const index = programs.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const program = programs[index];
  const prev = programs[index - 1];
  const next = programs[index + 1];

  const code = readProgramText(slug, program.file);
  const output = readProgramText(slug, "output.txt");
  const base = `/programs/${slug}`;

  return (
    <div className="fade-up">
      <Link href="/#programs" className="back">
        <ArrowLeft size={16} /> All programs
      </Link>

      <header className="prog-head">
        <span className="exp">Experiment {program.number}</span>
        <h1>{program.title}</h1>
        <p className="question">{program.question}</p>
      </header>

      <CodeBlock
        title={program.file}
        text={code}
        downloadHref={`${base}/${program.file}`}
        downloadName={program.file}
        shortcut
      />
      <p className="page-sub" style={{ marginTop: "0.7rem", fontSize: "0.9rem" }}>
        Tip: press <kbd>Ctrl</kbd> + <kbd>Alt</kbd> to copy the full program.
      </p>

      <h2 className="section-label">Sample Output</h2>
      <CodeBlock title="output.txt" text={output} />

      <nav className="pager">
        {prev ? (
          <Link href={`/programs/${prev.slug}`}>
            <ArrowLeft size={16} /> {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={`/programs/${next.slug}`}>
            {next.title} <ArrowRight size={16} />
          </Link>
        )}
      </nav>
    </div>
  );
}
