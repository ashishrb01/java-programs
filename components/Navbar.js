import Link from "next/link";
import { Coffee } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-inner">
        <Link href="/" className="logo">
          <Coffee size={20} /> Java Lab
        </Link>
        <div className="nav-actions">
          <Link href="/#programs" className="nav-link">Programs</Link>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
