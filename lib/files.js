import fs from "fs";
import path from "path";

// Reads a text file from public/programs/<slug>/<file> at build time.
export function readProgramText(slug, file) {
  const full = path.join(process.cwd(), "public", "programs", slug, file);
  return fs.readFileSync(full, "utf8");
}
