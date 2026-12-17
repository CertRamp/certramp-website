// Fails the build when a category in src/config/categories.ts has no route folder.
import { existsSync, readFileSync } from "node:fs";

const src = readFileSync(new URL("../src/config/categories.ts", import.meta.url), "utf8");
const ids = [...src.matchAll(/^\s+id: "([^"]+)",$/gm)].map((m) => m[1]);
const missing = ids.filter((id) => !existsSync(new URL(`../src/app/practice-exams/${id}/page.tsx`, import.meta.url)));
if (!ids.length || missing.length) {
  console.error(`✗ Missing category route(s): ${missing.join(", ") || "no ids found"}. Copy src/app/practice-exams/cloud/page.tsx.`);
  process.exit(1);
}
console.log(`✓ ${ids.length} category routes`);
