import { site } from "@/data/programs";

export default function Footer() {
  return (
    <footer className="footer">
      <p>
        © {new Date().getFullYear()} {site.owner}. Java Lab Programs, built with Next.js & React.
      </p>
    </footer>
  );
}
