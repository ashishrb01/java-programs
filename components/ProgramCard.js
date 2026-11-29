import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProgramIcon from "./ProgramIcon";

// Clicking the card opens the program page (like a profile link).
export default function ProgramCard({ program, delay = 0 }) {
  return (
    <Link
      href={`/programs/${program.slug}`}
      className="card program-card fade-up"
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="pc-top">
        <span className="pc-icon"><ProgramIcon name={program.icon} /></span>
        <span className="pc-num">#{String(program.number).padStart(2, "0")}</span>
      </div>
      <h3>{program.title}</h3>
      <p>{program.short}</p>
      <div className="tags">
        {program.tags.map((t) => (
          <span className="tag" key={t}>{t}</span>
        ))}
      </div>
      <span className="pc-open">View code <ArrowRight size={16} /></span>
    </Link>
  );
}
