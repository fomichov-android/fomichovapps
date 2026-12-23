# Brief for page writers (marketplace calculator landing pages for Margin Pro)

Goal: SEO landing pages on fomichovapps.com (GitHub Pages) that bring sellers who search "<marketplace> fee calculator" in their own
language to a free online calculator preset for that marketplace, and from there to the Android app Margin Pro (Google Play).
Each page must be genuinely useful, accurate and unique (no spun text), written natively for the country's sellers, in the words
they actually search with (put the main query in title, h1, first paragraph, calc_h2 and one FAQ question, naturally).

## How a page is built
- One Python file per page: tools/market-pages/pages/<id>.py defining `PAGE = dict(...)`.
- The model page is pages/de_amazon.py. Copy its structure and every key exactly (generator checks required keys).
- Generator: gen_market.py (template), common.py (strings and the check date shared by all pages of a language, so a change there changes them all).
- Test: from the repository root run `python3 tools/market-pages/gen_market.py /tmp/market-out` (it renders all pages into that folder;
  warnings about title/description length are for you to fix). Open the generated HTML in a browser, check that the profit card of the
  calculator equals the profit in your worked example table, and read your page once through.
- Then run the generator on the repository itself (`python3 tools/market-pages/gen_market.py .`), look at `git diff`, add the new address
  to sitemap.xml and follow the rules in CLAUDE.md.

## Keys (see de_amazon.py for the shape)
- id, order (number, sorts the links between sibling pages), lang (folder: en/de/fr/pt/es/uk/pl), hreflang (e.g. en-US), og_locale (en_US), play_hl (Play hl= param, e.g. en, en-GB, pt-BR, es-419, de, fr, uk, pl, en-IN)
- slug, market (display name), cluster (or omit), switch_label + switch_short (only for cluster pages)
- link_label (link text from sibling pages in same folder, include country when the folder holds several countries) + link_note (short fee hint)
- title (<= 65 chars, main query first, include 2026), description (120–160 chars), og_title, crumb, webapp_name, webapp_desc
- badge, h1, h1_accent, lead, pills (3 short items), hero_alt, calc_h2, calc_sub, cta_text, cta_btn
- fees_h2, fees_intro, fee_rows (3–6 tuples: fee name, rate, note), fees_source (date + "from the Margin Pro app presets" + "the marketplace's current fee page is what counts"; name the official page), fees_body (HTML: 2–3 <h3> + <p>)
- example_h2, example (cost, price, vatMode, optional shipping), example_intro (HTML <p>), example_after (HTML: <h3> + 2–3 <p>, may use placeholders
  {profit} {margin} {markup} {fee} {feevat} {fixed} {ship} {customer} {net} {vat} {cost} {breakeven}; these are filled with the computed values; use no other curly braces)
- tips_h2, tips (3 tuples: title, text), faq (5 tuples: question, answer HTML allowed: <strong>, no links), first FAQ = "How much are <market> fees in 2026?" in local words
- cfg: fee (% of what the customer pays), fixed (per order, page currency), feeVat (% VAT charged on the marketplace's fees; applied by the calculator
  only when the user picks "no VAT", i.e. a seller who can't reclaim it; 0 if the country has no such VAT on fees), shipping (default 0),
  currency (ISO), symbol, vatRate, vatMode ("none" | "included" | "ontop"), hideVat (true where sellers don't deal with VAT in the price, e.g. US sales tax, Brazil),
  note (one short line shown under the fee inputs, e.g. minimum fee or where to put FBA)
- optional: date_iso (this page's own check date), strings (dict that replaces shared strings from common.py on this page only)
- fmt: how the Python side formats money in the worked example: dict(pre, post, dec, grp, pct). Keep example amounts under 1,000 so grouping never matters.

## Facts
- Start from the rates in the Margin Pro app's presets (`app/src/main/assets/country_presets.json` in the app's own project, last verified 2026-12-12)
  and check them against the marketplace's OFFICIAL fee page (official domains only). If the
  official page clearly differs from the preset, use the official figure on the page and report the difference. Never invent a rate,
  a category rate, a subscription price or a rule you have not seen in the preset or an official page; when unsure, say less ("varies by category; see the
  fee list"). Mark anything approximate as approximate.
- Margin Pro app facts you may state: free Android app; any 2 of 5 values (cost, price, margin, markup, profit); presets for 25+ marketplaces and taxes
  for 60+ countries; VAT/fee VAT handling; discount table; break-even chart; calculation history; works offline; 15 UI languages. Nothing else
  (no iOS, no "AI", no ratings or download counts).
- Margin = profit / net revenue (after VAT). Markup = (net revenue − cost) / cost. The calculator's fee is a share of what the customer pays (incl. VAT).
- Tone: plain, practical, second person, short sentences; native wording for that country (US vs UK spelling; pt-BR; es-MX; uk without russisms). No dashes as
  punctuation in prose (use commas/periods), no hype, no exclamation marks.
