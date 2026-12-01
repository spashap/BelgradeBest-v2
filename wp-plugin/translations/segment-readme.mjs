// Splits readme.txt into the strings translate.wordpress.org shows for the
// stable-readme project (approximation: name, short description, headings,
// paragraphs, list items, FAQ questions/answers, changelog). Output keys are
// HTML-ish (markdown bold/code -> <strong>/<code>) because GlotPress stores
// the rendered readme. Exact msgids are re-matched against the real POT later
// (match-po.mjs); this list is what the translators work from.
import fs from "fs";
const src = fs.readFileSync(new URL("../belgradebest-countdown-for-expo-2027-belgrade/readme.txt", import.meta.url), "utf8").replace(/\r/g, "");
const md = s => s.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/`([^`]+)`/g, "<code>$1</code>");
const out = [];
const lines = src.split("\n");
out.push(lines[0].replace(/^===\s*|\s*===$/g, ""));
let i = lines.findIndex(l => l.startsWith("License URI")) + 2;
out.push(lines[i].trim());
let block = [];
const flush = () => { if (block.length) { out.push(md(block.join(" ").trim())); block = []; } };
for (i++; i < lines.length; i++) {
  const l = lines[i];
  if (/^== /.test(l)) { flush(); continue; }            // section titles are fixed by WordPress
  if (/^= .* =$/.test(l)) { flush(); out.push(l.replace(/^= | =$/g, "")); continue; }
  if (!l.trim()) { flush(); continue; }
  if (/^(\* |\d+\. )/.test(l)) { flush(); out.push(md(l.replace(/^(\* |\d+\. )/, ""))); continue; }
  block.push(l.trim());
}
flush();
const uniq = [...new Set(out)].filter(s => s !== "1.0.0");
fs.writeFileSync(new URL("./readme-segments.en.json", import.meta.url), JSON.stringify(uniq, null, 2) + "\n");
console.log(uniq.length, "segments");
