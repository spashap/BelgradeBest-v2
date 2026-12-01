// Builds .po files for translate.wordpress.org from the reviewed translations
// (<lang>.json: { readme: [...], code: [...] }, same order as
// readme-segments.en.json / code-strings.en.json).
//
//   node wp-plugin/translations/build-po.mjs            # fetch originals, write po/
//   node wp-plugin/translations/build-po.mjs --check    # report matches only
//
// The exact originals (msgid + msgctxt) come from translate.wordpress.org's own
// export of each project, so the import matches string for string. A translation
// is placed only when its English source matches an original after normalising
// entities, quotes and whitespace; anything unmatched is listed, never guessed.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const DIR = path.dirname(fileURLToPath(import.meta.url));
const SLUG = "belgradebest-countdown-for-expo-2027-belgrade";
const LANGS = ["de", "sk", "cs", "tr", "ar", "ja", "ko"];
const PROJECTS = { "stable-readme": "readme", stable: "code" };
const CHECK = process.argv.includes("--check");

const en = {
  readme: JSON.parse(fs.readFileSync(path.join(DIR, "readme-segments.en.json"), "utf8")),
  code: JSON.parse(fs.readFileSync(path.join(DIR, "code-strings.en.json"), "utf8")),
};

const ENT = { quot: '"', amp: "&", apos: "'", lt: "<", gt: ">", nbsp: " ", ndash: "–", mdash: "—", rarr: "→", hellip: "…" };
const norm = s =>
  s
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&([a-z]+);/gi, (m, n) => ENT[n.toLowerCase()] ?? m)
    .replace(/[“”„″]/g, '"')
    .replace(/[‘’′]/g, "'")
    .replace(/\s+/g, " ")
    .trim();
const bare = s => norm(s.replace(/<[^>]+>/g, ""));

// Minimal PO parser: msgctxt / msgid / msgstr with multi-line strings.
function parsePo(text) {
  const entries = [];
  let cur = null, field = null;
  const unq = s => JSON.parse(s.replace(/\\(?!["\\nt])/g, "\\\\"));
  for (const line of text.replace(/\r/g, "").split("\n")) {
    const m = /^(msgctxt|msgid|msgid_plural|msgstr(?:\[\d+\])?)\s+(".*")$/.exec(line);
    if (m) {
      if (m[1] === "msgctxt" || (m[1] === "msgid" && cur?.msgid !== undefined && cur.field !== "msgctxt")) {
        if (cur) entries.push(cur);
        cur = {};
      }
      cur ??= {};
      field = m[1];
      cur[field] = unq(m[2]);
      cur.field = field;
    } else if (/^".*"$/.test(line) && cur && field) {
      cur[field] += unq(line);
    }
  }
  if (cur) entries.push(cur);
  return entries.filter(e => e.msgid);
}

const esc = s => '"' + s.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\n/g, "\\n") + '"';

async function originals(project, lang) {
  const url = `https://translate.wordpress.org/projects/wp-plugins/${SLUG}/${project}/${lang}/default/export-translations/?format=po`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${project}/${lang}: HTTP ${res.status} (project not created yet?)`);
  const text = await res.text();
  if (!/msgid/.test(text)) throw new Error(`${project}/${lang}: no PO data returned`);
  return parsePo(text);
}

let problems = 0;
fs.mkdirSync(path.join(DIR, "po"), { recursive: true });
for (const lang of LANGS) {
  const tr = JSON.parse(fs.readFileSync(path.join(DIR, `${lang}.json`), "utf8"));
  for (const [project, kind] of Object.entries(PROJECTS)) {
    const src = en[kind], dst = tr[kind];
    if (src.length !== dst.length) throw new Error(`${lang}.${kind}: ${dst.length} strings, expected ${src.length}`);
    const byNorm = new Map(src.map((s, i) => [norm(s), dst[i]]));
    const byBare = new Map(src.map((s, i) => [bare(s), dst[i]]));
    let pos;
    try { pos = await originals(project, lang); } catch (e) { console.log(`✗ ${e.message}`); problems++; continue; }
    const out = [`msgid ""`, `msgstr ""`, `"Content-Type: text/plain; charset=UTF-8\\n"`, `"Language: ${lang}\\n"`, ""];
    const missed = [];
    let hit = 0;
    for (const e of pos) {
      if (e.msgid === "") continue;
      const t = byNorm.get(norm(e.msgid)) ?? byBare.get(bare(e.msgid));
      if (!t) { missed.push(e.msgid); continue; }
      hit++;
      if (e.msgctxt !== undefined) out.push(`msgctxt ${esc(e.msgctxt)}`);
      out.push(`msgid ${esc(e.msgid)}`, `msgstr ${esc(t)}`, "");
    }
    console.log(`${missed.length ? "!" : "✓"} ${lang} ${project}: ${hit}/${hit + missed.length} matched`);
    for (const m of missed) console.log(`    unmatched: ${m.slice(0, 100)}`);
    problems += missed.length;
    if (!CHECK) fs.writeFileSync(path.join(DIR, "po", `${project}-${lang}.po`), out.join("\n"));
  }
}
console.log(problems ? `\n${problems} problem(s) — see above.` : "\nAll originals matched.");
