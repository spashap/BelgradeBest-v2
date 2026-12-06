# BelgradeBest — traffic analysis, 6 December 2026

**Period:** the last 4 weeks (8 Nov – 5 Dec 2026), compared with the 4 weeks before (11 Oct – 7 Nov).

**Sources:**
- **GA4:** known bots and Meta crawlers removed (`lib/bot-traffic.ts`).
- **Bing Webmaster Tools:** daily totals; pages and queries come in weekly buckets.
- **Google Search Console:** search data, plus a URL-inspection check of 7 key pages.

## 1. The headline numbers

| | Last 4 weeks | 4 weeks before | Change |
|---|---|---|---|
| Sessions | 530 | 444 | **+19%** |
| Engaged sessions | 291 | 227 | **+28%** |
| Bing impressions | ~7,070 | ~5,690 | +24% |
| Bing clicks | ~207 | ~193 | +7% |
| Booking.com clicks (`aff_click_booking`) | 8 | — | first readable month |
| Welcome Pickups / Air Serbia clicks | 0 | — | |

- **Traffic is growing.** The late-November dip was a Thanksgiving week plus a one-off Swiss spike the week before. It was not a ranking loss.
- **Bing is giving us more impressions, but a smaller share of them click** (CTR down from 3.4% to 2.9%). That matches more answers being shown directly in Copilot.

## 2. Which search engines bring traffic

| Source | Sessions | Engaged | Note |
|---|---|---|---|
| Bing | 191 | 71% | the main channel |
| DuckDuckGo | 56 | 59% | uses Bing's results |
| Ecosia | 43 | 56% | uses Bing's results |
| Yahoo (all countries) | ~33 | ~70% | uses Bing's results |
| ChatGPT | 23 | 78% | growing (17 before); the most engaged source |
| Facebook | 19 | 53% | |
| Google | ~0 | — | see below |
| Direct | 145 | 28% | mostly noise: bots, apps and preview fetches |

- **About 320 of 530 sessions (60%) come from Bing or engines built on Bing.** Ranking well in Bing means ranking in all of them.
- **Google sends essentially nothing:** 86 impressions in 4 weeks, almost all from Serbia at position 80 or worse.
  - The cause is indexing, not content. URL inspection on 6 Dec:
    - `/expo-2027` and `/` are indexed.
    - `/de/expo-2027/guide`, `/plan-your-trip/airport-to-city` and `/plan-your-trip/visa-and-entry` are "Discovered – currently not indexed".
    - `/where-to-stay/where-to-stay-in-belgrade` and `/expo-2027/where-to-stay-for-expo` are "Crawled – currently not indexed".
    - Search Console's sitemap report says 0 of 157 indexed. It may lag, since inspection shows two pages indexed, but either way coverage is tiny.
  - Google is treating the domain as low-authority. The fix is earned links over time (the WordPress plugin is one source), not page edits.
  - What you can do: in Search Console, use "Request indexing" on the 5–8 money pages (10 a day are allowed).

## 3. Which languages win

| Language | Sessions (before) | Engaged | Avg engagement / session | Bing CTR |
|---|---|---|---|---|
| **German** | **142** (53) | **70%** | **160 s** | **~7.4%** |
| English | 378 (386) | 48% | 71 s | ~2% |
| Slovak | 10 (5) | 80% | 36 s | small |
| Czech | 0 | — | — | no impressions yet |

- **German is the clear winner.** It is 6 pages, but brings 27% of all sessions and about 40% of Bing clicks.
  - `/de/expo-2027/guide` is now the **#1 landing page on the whole site**: 78 sessions, 205 s each.
  - On the same position, German results get clicked 3–4 times as often as English ones: there is less competition, and our title matches the German query.
  - Germany (100), Switzerland (53) and Austria (27) are 34% of all sessions.
- **English is flat** (378 vs 386). All the growth came from German.
- **Slovak is small but engaged; Czech hasn't started yet.** Both are tied to ticket news that hasn't happened.
- **Other languages reading the English pages** (by browser language): Chinese 24, French 13, Russian 9, Japanese 7, Hungarian 7. None of these is big enough to justify a new language yet.

## 4. What readers engage with

| Page | Landings | Engaged | Time | What it means |
|---|---|---|---|---|
| /de/expo-2027/guide | 78 | 71% | 205 s | the best page on the site |
| /expo-2027 (hub) | 53 | 79% | 116 s | |
| /de/expo-2027 | 39 | 69% | 110 s | |
| /expo-2027/tracker | 10 | 70% | 199 s, **6.5 pages** | the "browse" page: it moves readers through the site |
| /plan-your-trip/visa-and-entry | 11 | 18% | 242 s | read deeply by the few who stay |
| /plan-your-trip/money | 20 | 25% | 70 s | quick answer, then they leave (fine — no affiliate allowed here) |
| /expo-2027/tickets | 18 | 33% | 12 s | readers want a price we can't give yet |

- **Visitors come for the Expo, and they read.** The Expo cluster (EN and DE) is most of the engaged time.
- **Desktop dominates:** 333 desktop sessions vs 191 mobile, and desktop readers engage longer.

## 5. Where the money is (and isn't)

- **All 8 Booking.com clicks came from the Expo stay pages:**
  - 5 from `/expo-2027/where-to-stay-for-expo`;
  - 2 from its German twin;
  - 1 from `/where-to-stay/belgrade-old-town-vs-new-belgrade`.
- **Those stay pages convert very well,** but almost nobody reaches them:
  - The two Expo stay pages had 22 views between them and produced 7 clicks, so **about 1 click for every 3 views**.
  - But they get **22 of 963 page views (2%)**.
  - The main English stay hub `/where-to-stay` gets 15 views at 32 s and no clicks.
- **The German guide sends its readers to the wrong page.**
  - It is the #1 landing page, and it points to the **English** `/where-to-stay` hub, marked "(EN)", 4 times.
  - Meanwhile the German `/de/expo-2027/where-to-stay-for-expo` exists, with hotel cards, and converts.
- **The airport page converts nothing:** `/plan-your-trip/airport-to-city` had 15 landings and 20 views, but 0 Welcome Pickups clicks. Its Bing clicks also fell from 10 to 2.
- **The ticket pages get readers but don't pass them on.** `/expo-2027/tickets` and `/de/expo-2027/tickets` had 64 views between them, with one in-text stay link near the bottom.

## 6. What can practically improve (in order of booking value per hour)

1. **The German guide should send readers to German stay pages.** About 15 minutes.
   - Point the stay step and the "Unterkunft (EN)" links in `/de/expo-2027/guide` to `/de/expo-2027/where-to-stay-for-expo` (and `/de/where-to-stay/where-to-stay-in-belgrade`).
   - It is the busiest page, and its target is the page that converts. Same check on `/de/expo-2027` (the hub).
2. **Make the Expo stay page the next step everywhere Expo readers are.** About 1–2 hours.
   - On the hub, the tickets pages (EN and DE) and what-is-it, add a short, visible "where to stay for the Expo" block high on the page, not only in the closing paragraph.
   - **Target:** stay-page views go from 2% to 6–8% of views. At the current conversion that is about 3× the Booking clicks.
3. **Fix the airport page's conversion.** About 1 hour.
   - Look at why 20 views give no Welcome Pickups click: placement, wording, or a block hidden below the fold.
   - Make the transfer option the visible answer to "how do I get from the airport", with the honest price comparison next to it.
4. **Ask Google to index the money pages.** You, 10 minutes.
   - In Search Console, run URL Inspection → "Request indexing" on:
     - `/expo-2027/where-to-stay-for-expo`;
     - `/where-to-stay/where-to-stay-in-belgrade`;
     - `/plan-your-trip/airport-to-city`;
     - `/de/expo-2027/guide`;
     - `/de/expo-2027/where-to-stay-for-expo`;
     - `/expo-2027/tickets`;
     - `/plan-your-trip/visa-and-entry`;
     - `/expo-2027/tracker`.
   - It's free, and the only Google lever we have this month.
   - **Done 6 Dec 2026.** Requested for 7 of the 8 pages, plus the two new German pages (`/de/plan-your-trip/taxis-in-belgrade`, `/de/plan-your-trip/getting-around`). `/expo-2027/tracker` was already indexed, so it was skipped. Inspection on the day showed:
     - `/plan-your-trip/airport-to-city` and `/de/expo-2027/guide` were "URL is unknown to Google";
     - the English stay pages and tickets were "Crawled – currently not indexed", with the last crawl back in July/August.
5. **German: deepen, don't widen.** Planning; build only after steps 1–2.
   - German is 2.3× more engaged and converts. The next German twins with booking value are:
     - **getting around Belgrade**;
     - the **taxi** page (Welcome Pickups).
   - (The Expo location page already has a German twin.) Both were built on 6 Dec 2026 (BB-CHG-0079).
   - Each twin doubles the upkeep for that page (the twin rule), so add only pages on the booking route.
6. **Leave alone for now:**
   - **Slovak and Czech:** wait for the ticket news; the on-sale kit is ready.
   - **New languages:** none is above 25 sessions.
   - **The English hub title:** position 5 on "expo 2027" against the official sites; 2.2% CTR is normal there.
   - **Checked 6 Dec 2026:** no official ticket prices or on-sale date yet, so the Slovak/Czech kit stays parked.

## TL;DR

- **Traffic is up 19%, engaged sessions up 28%.** Nearly all the growth is German.
- **Search = Bing:** Bing and the engines that use its results (DuckDuckGo, Ecosia, Yahoo) are 60% of visits. ChatGPT is small but the best-engaged source. **Google has barely indexed the site.**
- **German is the winning language:** 6 pages, 27% of sessions, about 3.5× the Bing click rate, and the #1 page on the site.
- **The money problem is routing, not traffic.** The Expo stay pages convert about 1 click per 3 views but get only 2% of views. The #1 page, the German guide, sends readers to the English stay hub instead.
- **Your part:** say yes to fixes 1–3 (I can do them today), and request indexing in Search Console for the 8 pages in step 4.
