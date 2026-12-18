#!/usr/bin/env node
/**
 * Runs after `next build` (npm "postbuild"). Keeps the static export under the
 * IONOS Deploy Now size quota (50 MB) as the catalogue and content grow.
 *
 * 1. Removes the RSC navigation payloads: every page's `index.txt` and the
 *    per-segment `__next.*.txt` files. They are only used by next/link for
 *    client-side navigation and prefetching. The site links with plain <a>
 *    elements instead (src/components/ui/Link.tsx), so the browser never requests
 *    them. Each page's HTML still contains its own inline payload for hydration.
 * 2. Re-encodes the generated Open Graph images (`opengraph-image`, 1200×630 PNG)
 *    as palette PNGs. They are flat graphics (solid colours, text, bars), so the
 *    result is visually identical at roughly a quarter of the size.
 */
import { readdirSync, readFileSync, statSync, unlinkSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";
import sharp from "sharp";

const out = new URL("../out", import.meta.url).pathname;
const stats = { full: 0, fullBytes: 0, og: 0, ogBefore: 0, ogAfter: 0 };
const ogFiles = [];

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const s = statSync(p);
    if (s.isDirectory()) walk(p);
    else if ((name.startsWith("__next.") && name.endsWith(".txt")) || name === "index.txt") {
      stats.full++;
      stats.fullBytes += s.size;
      unlinkSync(p);
    } else if (name === "opengraph-image") ogFiles.push(p);
  }
}

walk(out);

/*
 * 3. Serves content pages as plain static HTML. Most pages have no interactive
 *    React component: the only client behaviour is the mobile menu and analytics
 *    events. For those pages the React runtime scripts and the inline RSC
 *    payload (self.__next_f, about 60% of each HTML file) are removed and
 *    public/site.js, which reproduces both behaviours, is added instead, plus a
 *    plain Umami tag (next/script would need the runtime). Pages with interactive
 *    components (exam-changes filter, quiz result) keep hydration; the catalogue
 *    filters run in public/site.js. The readiness check and glossary search run as plain scripts
 *    (public/readiness.js, public/site.js) and are staticized too.
 */
const hydrated = [
  /^practice-exams\/[^/]+\/result\/index\.html$/,
  /^exam-changes\/index\.html$/,
  /^de\/pruefungsaenderungen\/index\.html$/,
];
const env = Object.fromEntries(
  readFileSync(new URL("../.env.production", import.meta.url), "utf8")
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("#") && l.includes("="))
    .map((l) => [l.slice(0, l.indexOf("=")), l.slice(l.indexOf("=") + 1)]),
);
const umamiId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID ?? env.NEXT_PUBLIC_UMAMI_WEBSITE_ID ?? "";
const umamiSrc = process.env.NEXT_PUBLIC_UMAMI_SCRIPT_URL ?? env.NEXT_PUBLIC_UMAMI_SCRIPT_URL ?? "https://cloud.umami.is/script.js";
const provider = process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER ?? env.NEXT_PUBLIC_ANALYTICS_PROVIDER ?? "none";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? env.NEXT_PUBLIC_SITE_URL ?? "https://certramplearning.com";
const umamiTag =
  provider === "umami" && umamiId
    ? `<script defer src="${umamiSrc}" data-website-id="${umamiId}" data-domains="${new URL(siteUrl).hostname}" data-do-not-track="true"></script>`
    : "";
const staticStats = { pages: 0, before: 0, after: 0 };

/*
 * site.js and readiness.js keep fixed names, but .htaccess caches every .js file for a year as
 * immutable. A content hash in the query string gives each version its own URL, so visitors get
 * an update on their next page view instead of up to a year later.
 */
const versioned = (file) =>
  `/${file}?v=${createHash("sha256").update(readFileSync(join(out, file))).digest("hex").slice(0, 10)}`;
const siteJs = versioned("site.js");
const readinessJs = versioned("readiness.js");

function staticize(dir, rel = "") {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const r = rel ? `${rel}/${name}` : name;
    if (statSync(p).isDirectory()) {
      if (name !== "_next") staticize(p, r);
      continue;
    }
    if (!name.endsWith(".html") || hydrated.some((re) => re.test(r))) continue;
    const html = readFileSync(p, "utf8");
    let next = html
      // React runtime and chunk scripts (async or noModule)
      .replace(/<script src="\/_next\/[^"]*"[^>]*><\/script>/g, "")
      // inline RSC payload and runtime bootstrap scripts (never JSON-LD)
      .replace(/<script>(?:\(self\.__next_[a-z]=|self\.__next_[a-z]\.push)[\s\S]*?<\/script>/g, "")
      // preloads for scripts that no longer load
      .replace(/<link rel="preload" as="script"[^>]*\/?>/g, "")
      .replace(/<link rel="preload" href="[^"]*" as="script"\/?>/g, "")
      .replace(/<link rel="modulepreload"[^>]*\/?>/g, "");
    if (next.includes("self.__next_")) {
      console.warn(`! ${r}: unknown Next.js inline script left in place, page not staticized`);
      continue;
    }
    next = next
      .replace("</body>", `<script defer src="${siteJs}"></script>${umamiTag}</body>`)
      .replaceAll('src="/readiness.js"', `src="${readinessJs}"`);
    staticStats.pages++;
    staticStats.before += Buffer.byteLength(html);
    staticStats.after += Buffer.byteLength(next);
    writeFileSync(p, next);
  }
}

staticize(out);

/*
 * 4. German pages get <html lang="de">. The root layout is shared by every route and sets
 *    lang="en", so without this screen readers read /de/ pages with English pronunciation
 *    (WCAG 3.1.1) and search engines get the wrong language signal. Hydrated pages are
 *    included: React does not touch the <html> attributes after load.
 */
const langStats = { pages: 0 };
function setLang(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) setLang(p);
    else if (name.endsWith(".html")) {
      const html = readFileSync(p, "utf8");
      const next = html.replace(/<html lang="en"/, '<html lang="de"');
      if (next !== html) {
        writeFileSync(p, next);
        langStats.pages++;
      }
    }
  }
}
try {
  if (statSync(join(out, "de")).isDirectory()) setLang(join(out, "de"));
} catch {
  /* no German pages in this build */
}

for (const p of ogFiles) {
  const input = readFileSync(p);
  // Only touch real PNGs; leave anything unexpected alone.
  if (input.subarray(1, 4).toString() !== "PNG") continue;
  const output = await sharp(input).png({ palette: true, quality: 90, effort: 10, compressionLevel: 9 }).toBuffer();
  stats.ogBefore += input.length;
  if (output.length < input.length) {
    writeFileSync(p, output);
    stats.ogAfter += output.length;
  } else stats.ogAfter += input.length;
  stats.og++;
}

const mb = (b) => (b / 1e6).toFixed(1);
console.log(`✓ pruned ${stats.full} unused RSC navigation files (index.txt, __next.*.txt) (${mb(stats.fullBytes)} MB) from out/`);
console.log(`✓ compressed ${stats.og} Open Graph images (${mb(stats.ogBefore)} MB → ${mb(stats.ogAfter)} MB)`);
console.log(
  `✓ served ${staticStats.pages} pages as static HTML without React runtime (${mb(staticStats.before)} MB → ${mb(staticStats.after)} MB)`,
);
console.log(`✓ set lang="de" on ${langStats.pages} German pages`);
