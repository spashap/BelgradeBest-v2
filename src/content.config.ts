import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// One `articles` collection, folder-per-leg: src/content/articles/<leg>/<slug>.md
// id resolves to "<leg>/<slug>". Body = the original body.md verbatim (CommonMark,
// H2+ only — the H1/lede/hero/FAQ/links all render from frontmatter, matching the
// old ArticleTemplate split). Frontmatter is merged by scripts/port-content.mjs.

export const LEGS = [
  "visit-belgrade",
  "plan-your-trip",
  "where-to-stay",
  "food-and-nightlife",
  "expo-2027",
  "invest-and-relocate",
] as const;

const articleSchema = z.object({
    // identity / routing
    leg: z.enum(LEGS),
    slug: z.string().regex(/^[a-z0-9-]+$/),
    // SEO / head
    title: z.string(),
    shortTitle: z.string(),
    description: z.string(),
    // article surface
    lede: z.string(),
    heroLabel: z.string(),
    heroAlt: z.string().optional(),
    lastUpdated: z.string(), // ISO date
    // structure (mirrored from site-schema.json slug entry; schema stays the master)
    order: z.number().int().default(999),
    visible: z.boolean().default(true),
    intent: z.enum(["leisure", "investor", "both"]).nullable().default(null),
    priority: z.enum(["P1", "P2", "P3"]).default("P3"),
    noindex: z.boolean().default(false),
    // internal links — porter-seeded convenience; the RENDER source of truth is
    // site-schema.json via lib/links.ts (kept here only for reference/back-compat).
    linksTo: z.array(z.string()).default([]),
    // FAQ (was faqs.json) -> FAQPage schema
    faqs: z
      .array(z.object({ question: z.string(), answer: z.string() }))
      .default([]),
    // optional editorial extras carried from the old registries / page props
    isFaqCandidate: z.boolean().optional(),
    unknowns: z.array(z.string()).default([]),
    // Stay-affiliate target keys (resolve via src/data/stay-affiliates.json).
    // Render-gated: a target only shows once its affiliate is enabled+url-set.
    stayTargets: z.array(z.string()).default([]),
    // Travel-partner keys (transfers, flights, eSIM) -> src/data/partner-links.json.
    partnerTargets: z.array(z.string()).default([]),
    // One internal href (English path) shown as a "next step" card above the
    // article body — the routing card that sends Expo readers to the money page.
    // A reference only: title/teaser come from the target page (its twin in the
    // reader's language when one exists).
    nextStep: z.string().optional(),
    // Optional teaser for that card, written for the reader of THIS page. Without
    // it the card repeats the target's SEO description, which is long and generic.
    nextStepText: z.string().optional(),
});

const articles = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/articles" }),
  schema: articleSchema,
});

// German mirror of the Expo cluster (lib/i18n.ts). A SEPARATE collection so no
// existing getCollection("articles") caller (routes, RSS, llms.txt, links,
// content plan) ever sees a German file. Same schema; `slug` = the English
// slug it translates, so /de/<leg>/<slug> <-> /<leg>/<slug> is a pure mapping.
const de = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/de" }),
  schema: articleSchema,
});

// Slovak pilot (2026-10-14): same mechanics as `de`, three Expo pages.
const sk = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/sk" }),
  schema: articleSchema,
});

// Czech pilot (2026-11-15): same mechanics as `sk`.
const cs = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/cs" }),
  schema: articleSchema,
});

export const collections = { articles, de, sk, cs };
