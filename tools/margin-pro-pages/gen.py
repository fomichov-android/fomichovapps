#!/usr/bin/env python3
"""OUTDATED, do not run on the site. Generates <lang>/margin-pro/index.html for en, uk, es, pt, de, fr.

The pages were later edited by hand: Polish and Turkish exist only as HTML, so output from here
drops them from hreflang, og:locale and the language menu. main() refuses to write into the site.
To compare with the live pages: python3 gen.py /tmp/margin-pro-out
Content lives in content.py (one dict per language). Template is below.
"""
import html
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from content import LANGS, ORDER  # noqa: E402

SITE = "https://fomichovapps.com"
PKG = "com.defun.checkmargins"
PLAY_SVG = ('<svg class="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M3.609 1.814L13.792 12 3.61 22.186a2.41 2.41 0 0 1-.61-.954V2.768c.15-.37.363-.7.61-.954zm11.603 11.604l2.49 2.49-11.232 6.447 8.742-8.937zM4.47 1.253L15.7 7.7l-2.489 2.49L4.47 1.253zm13.149 7.747l2.84 1.63c1.02.585 1.02 1.542 0 2.128l-2.84 1.63-2.12-2.12 2.12-2.268z"/></svg>')
PLAY_SVG_SM = PLAY_SVG.replace('class="w-5 h-5 fill-current"', 'class="w-3.5 h-3.5 fill-current shrink-0"')
UI_LANGS = ["en", "uk", "de", "es", "es-419", "pt", "fr", "id", "hi", "ja", "zh", "ar", "ko", "fa", "ru"]



def explain(body):
    """Turn the formulas text (h3 sections) into a card layout: formula cards, then a 2-column grid."""
    import re as _re
    parts = _re.split(r"\s*<h3>(.*?)</h3>\s*", body.strip())
    secs = [(parts[i], parts[i + 1].strip()) for i in range(1, len(parts) - 1, 2)]
    first_title, first_html = secs[0]
    cards = []
    for f in _re.findall(r'<code class="mp-formula">(.*?)</code>', first_html):
        term, expr = f.split(" = ", 1)
        cards.append(f'          <div class="mp-fcard"><div class="mp-fterm">{term}</div><div class="mp-fexpr">= {expr}</div></div>')
    rest = []
    for title, html in secs[1:]:
        rest.append(f'          <div class="mp-xcard mp-prose">\n            <h3>{title}</h3>\n            {html}\n          </div>')
    return ('      <div class="mp-explain">\n'
            f'        <h3 class="mp-explain-h">{first_title}</h3>\n'
            '        <div class="mp-fgrid">\n' + "\n".join(cards) + '\n        </div>\n'
            '        <div class="mp-xgrid">\n' + "\n".join(rest) + '\n        </div>\n'
            '      </div>')

def e(s):
    return html.escape(s, quote=True)


def page_url(code):
    return f"{SITE}/{code}/margin-pro/"


def play_url(c):
    return f"https://play.google.com/store/apps/details?id={PKG}&hl={c['play_hl']}"


def json_ld(code, c):
    graph = [
        {
            "@type": "Person",
            "@id": f"{SITE}/#developer",
            "name": "Maksym Fomichov",
            "jobTitle": "Android Developer & Software Engineer",
            "email": "fomichov.developer@gmail.com",
            "url": f"{SITE}/en/",
            "sameAs": ["https://play.google.com/store/apps/dev?id=5082361350201276993"],
        },
        {
            "@type": "BreadcrumbList",
            "itemListElement": [
                {"@type": "ListItem", "position": 1, "name": "Maksym Fomichov Apps", "item": f"{SITE}/{c['home']}/"},
                {"@type": "ListItem", "position": 2, "name": c["crumb"], "item": page_url(code)},
            ],
        },
        {
            "@type": "WebApplication",
            "@id": f"{page_url(code)}#calculator",
            "name": c["webapp_name"],
            "url": f"{page_url(code)}#calculator",
            "applicationCategory": "BusinessApplication",
            "operatingSystem": "Any (web browser)",
            "inLanguage": c["hreflang"],
            "isAccessibleForFree": True,
            "description": c["webapp_desc"],
            "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD"},
            "author": {"@id": f"{SITE}/#developer"},
        },
        {
            "@type": "SoftwareApplication",
            "@id": f"{SITE}/en/margin-pro/#app",
            "name": "Margin Pro: Margin Calculator",
            "operatingSystem": "Android",
            "applicationCategory": "BusinessApplication",
            "inLanguage": UI_LANGS,
            "url": page_url(code),
            "installUrl": f"https://play.google.com/store/apps/details?id={PKG}",
            "downloadUrl": f"https://play.google.com/store/apps/details?id={PKG}",
            "image": f"{SITE}/assets/icons/margin-pro.png",
            "screenshot": [f"{SITE}/assets/margin-pro/screen-{n}-{c['shots']}.png" for n in ("main", "chart", "history", "settings")],
            "description": c["app_desc"],
            "featureList": [f["title"] for f in c["features"]],
            "softwareVersion": "3.3.0",
            "author": {"@id": f"{SITE}/#developer"},
            "publisher": {"@id": f"{SITE}/#developer"},
            "offers": {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "USD",
                "availability": "https://schema.org/InStock",
                "url": f"https://play.google.com/store/apps/details?id={PKG}",
            },
        },
        {
            "@type": "FAQPage",
            "@id": f"{page_url(code)}#faq",
            "mainEntity": [
                {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a_plain}}
                for q, a_html, a_plain in c["faq"]
            ],
        },
    ]
    return json.dumps({"@context": "https://schema.org", "@graph": graph}, ensure_ascii=False, indent=2)


def hreflang_links():
    out = []
    for code in ORDER:
        out.append(f'  <link rel="alternate" hreflang="{LANGS[code]["hreflang"]}" href="{page_url(code)}">')
    out.append(f'  <link rel="alternate" hreflang="x-default" href="{page_url("en")}">')
    return "\n".join(out)


def lang_menu(code):
    c = LANGS[code]
    items = []
    for other in ORDER:
        o = LANGS[other]
        if other == code:
            items.append(f'<li><span class="is-current">{e(o["lang_name"])}</span></li>')
        else:
            items.append(f'<li><a href="../../{other}/margin-pro/" hreflang="{o["hreflang"]}" lang="{o["hreflang"]}">{e(o["lang_name"])}</a></li>')
    return (f'<details class="mp-lang"><summary aria-label="{e(c["lang_label"])}">🌐 {c["short"]} ▾</summary>'
            f'<ul>{"".join(items)}</ul></details>')


def features_html(c):
    cards = []
    for f in c["features"]:
        cards.append(f'''        <div class="bg-brand-card border border-brand-border rounded-2xl p-6 space-y-3 hover:border-slate-700 transition">
          <div class="feat-ico">{f["icon"]}</div>
          <h3 class="text-base font-bold text-white">{f["title"]}</h3>
          <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">{f["text"]}</p>
        </div>''')
    return "\n".join(cards)


def compare_rows(c):
    rows = []
    for name, web, app in c["compare_rows"]:
        rows.append(f'<tr><td>{name}</td><td>{web}</td><td>{app}</td></tr>')
    return "\n            ".join(rows)


def shots_html(c):
    out = []
    for key, caption in c["shot_captions"]:
        src = f'../../assets/margin-pro/screen-{key}-{c["shots"]}.webp'
        out.append(f'''        <div class="space-y-3 text-center flex flex-col items-center">
          <div class="w-full max-w-[300px] flex items-center justify-center">
            <img width="1410" height="2968" loading="lazy" decoding="async" src="{src}" alt="{e(caption)}" class="w-full h-auto drop-shadow-xl select-none">
          </div>
          <p class="text-xs font-semibold text-slate-300">{e(caption)}</p>
        </div>''')
    return "\n".join(out)


def faq_html(c):
    out = []
    for q, a_html, _ in c["faq"]:
        out.append(f'''        <div class="bg-brand-card border border-brand-border rounded-xl p-5 space-y-2">
          <h3 class="font-bold text-white text-sm sm:text-base">{e(q)}</h3>
          <p class="text-slate-300 leading-relaxed">{a_html}</p>
        </div>''')
    return "\n".join(out)


MARKETS_H = {
    "en": ("Fee calculators for marketplaces", "The same calculator, preset with each marketplace's fees and currency."),
    "uk": ("Калькулятори комісій майданчиків", "Той самий калькулятор, уже налаштований під комісії й валюту кожного майданчика."),
    "es": ("Calculadoras de comisiones por marketplace", "La misma calculadora, ya configurada con las comisiones y la moneda de cada marketplace."),
    "pt": ("Calculadoras de taxas por marketplace", "A mesma calculadora, já configurada com as taxas e a moeda de cada marketplace."),
    "de": ("Gebührenrechner für Marktplätze", "Derselbe Rechner, vorbelegt mit den Gebühren und der Währung des jeweiligen Marktplatzes."),
    "fr": ("Calculateurs de frais par marketplace", "Le même calculateur, préréglé avec les frais et la devise de chaque marketplace."),
}
EXTRA_MARKETS = {"en": ["pl"]}


def markets_html(code):
    import json as _j
    path = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "market-pages", "pages.json")
    if not os.path.exists(path):
        return ""
    pages = [p for p in _j.load(open(path, encoding="utf-8")) if p["lang"] in [code] + EXTRA_MARKETS.get(code, [])]
    if not pages:
        return ""
    h2, intro = MARKETS_H[code]
    items = "\n          ".join(
        f'<li><a href="../../{p["lang"]}/margin-pro/{p["slug"]}/"' + ("" if p["lang"] == code else f' hreflang="{p["hreflang"]}" lang="{p["hreflang"]}"')
        + f'>{e(p["link_label"])} <span>{e(p["link_note"])}</span></a></li>' for p in pages)
    return f"""
    <!-- MARKETPLACE CALCULATORS -->
    <section id="marketplaces" class="space-y-4">
      <h2 class="text-xl sm:text-2xl font-extrabold text-white">{h2}</h2>
      <p class="text-sm text-slate-400">{intro}</p>
      <ul class="mk-related">
          {items}
      </ul>
    </section>
"""


def render(code):
    c = LANGS[code]
    all_apps = "../" if c["home"] == code else f"../../{c['home']}/"
    og_alt = "\n".join(f'  <meta property="og:locale:alternate" content="{LANGS[o]["og_locale"]}">' for o in ORDER if o != code)
    play = play_url(c)
    return f'''<!DOCTYPE html>
<html lang="{c["hreflang"]}" class="scroll-smooth">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{e(c["title"])}</title>
  <meta name="description" content="{e(c["description"])}">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
  <meta name="theme-color" content="#111827">
  <meta name="author" content="Maksym Fomichov">

  <!-- Canonical & Bidirectional Hreflang -->
  <link rel="canonical" href="{page_url(code)}">
{hreflang_links()}
  <link rel="manifest" href="../../manifest.webmanifest">

  <!-- Favicon -->
  <link rel="icon" type="image/png" href="../../assets/icons/favicon.png">
  <link rel="apple-touch-icon" href="../../assets/icons/margin-pro.png">

  <!-- Open Graph / Social Preview -->
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Maksym Fomichov Apps">
  <meta property="og:locale" content="{c["og_locale"]}">
{og_alt}
  <meta property="og:title" content="{e(c["og_title"])}">
  <meta property="og:description" content="{e(c["description"])}">
  <meta property="og:url" content="{page_url(code)}">
  <meta property="og:image" content="{SITE}/assets/cover.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="675">
  <meta property="og:image:alt" content="{e(c["og_title"])}">

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="{e(c["og_title"])}">
  <meta name="twitter:description" content="{e(c["description"])}">
  <meta name="twitter:image" content="{SITE}/assets/cover.jpg">

  <!-- Schema.org JSON-LD (@graph: Person, BreadcrumbList, WebApplication, SoftwareApplication, FAQPage) -->
  <script type="application/ld+json">
{json_ld(code, c)}
  </script>

  <link rel="stylesheet" href="../../assets/css/comfort-theme.css">
  <script src="../../assets/js/site-core.js"></script>
  <link rel="stylesheet" href="../../assets/css/margin-calc.css">
  <script src="../../assets/js/margin-calc.js" defer></script>
  <link rel="stylesheet" href="/assets/css/tailwind.css">
</head>
<body data-app="margin-pro" class="has-mobile-cta bg-brand-dark text-slate-100 font-sans antialiased selection:bg-amber-400 selection:text-black min-h-screen flex flex-col">

  <!-- Navigation -->
  <header class="border-b border-brand-border bg-[#0a0f1d] sticky top-0 z-50">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">

      <div class="flex items-center gap-3">
        <a href="{all_apps}" class="text-xs font-semibold text-slate-400 hover:text-white transition flex items-center gap-1.5 mr-2">
          ← <span class="hidden sm:inline">{e(c["all_apps"])}</span>
        </a>
        <div class="h-4 w-px bg-slate-800 hidden sm:block"></div>
        <a href="./" class="flex items-center gap-2.5">
          <img width="512" height="512" src="../../assets/icons/margin-pro.webp" alt="Margin Pro"
               class="w-8 h-8 rounded-lg border border-slate-700 bg-slate-900 object-cover">
          <span class="font-extrabold text-base tracking-tight text-white">Margin <span class="text-brand-amber">Pro</span></span>
        </a>
      </div>

      <div class="flex items-center gap-2 sm:gap-3 shrink-0">
        <a href="{play}" target="_blank" rel="noopener noreferrer"
           class="js-gp-link hidden sm:inline-flex items-center gap-2 bg-brand-amber hover:bg-brand-amberHover text-black text-xs font-black px-4 py-2 rounded-lg transition active:scale-95 shadow-md shrink-0">
          {PLAY_SVG_SM}
          <span>{e(c["install"])}</span>
        </a>

        <!-- Eye-Comfort Theme Switcher -->
        <button type="button" class="theme-toggle-btn js-theme-toggle" aria-label="Toggle theme"></button>

        <!-- Lang Switcher -->
        {lang_menu(code)}
      </div>

    </div>
  </header>

  <main class="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-20 flex-grow w-full space-y-16">

    <!-- HERO -->
    <section class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
      <div class="lg:col-span-7 space-y-6 text-center lg:text-left">
        <h1 class="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
          {c["h1"]} <br>
          <span class="text-brand-amber">{c["h1_accent"]}</span>
        </h1>
        <p class="hero-for">{c["badge"]}</p>
        <p class="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto lg:mx-0">
          {c["lead"]}
        </p>
        <div class="space-y-4 pt-2">
          <div class="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
            <a href="#calculator"
               class="inline-flex items-center justify-center gap-2.5 bg-brand-amber hover:bg-brand-amberHover text-black font-extrabold text-sm sm:text-base px-7 py-3.5 rounded-xl shadow-lg transition active:scale-95">
              {e(c["hero_calc_btn"])}
            </a>
            <a href="{play}" target="_blank" rel="noopener noreferrer"
               class="js-gp-link inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-brand-card hover:bg-brand-border text-white text-sm font-bold border border-brand-border transition">
              {PLAY_SVG}
              {e(c["hero_app_btn"])}
            </a>
          </div>
          <div class="flex flex-wrap gap-3 justify-center lg:justify-start text-xs font-semibold text-slate-400">
            {"".join(f'<span class="flex items-center gap-1.5"><span class="text-brand-emerald">✓</span> {p}</span>' for p in c["pills"])}
          </div>
        </div>
      </div>
      <div class="lg:col-span-5 flex justify-center">
        <div class="w-full max-w-[300px] sm:max-w-[330px] flex items-center justify-center">
          <img width="1410" height="2968" fetchpriority="high" decoding="async" src="../../assets/margin-pro/screen-main-{c["shots"]}.webp"
               alt="{e(c["hero_img_alt"])}" class="w-full h-auto drop-shadow-2xl select-none">
        </div>
      </div>
    </section>

    <!-- ONLINE MARGIN CALCULATOR -->
    <section id="calculator" class="mc-calc" aria-labelledby="calculator-title">
      <h2 id="calculator-title" class="mc-title">{c["calc_h2"]}</h2>
      <p class="mc-sub">{c["calc_sub"]}</p>
      <div class="mc-app" data-margin-calc>
        <noscript><p>{c["noscript"]}</p></noscript>
      </div>
      <div class="mc-cta">
        <p>{c["calc_cta_text"]}</p>
        <a href="{play}" target="_blank" rel="noopener noreferrer" class="js-gp-link mc-cta-btn">{e(c["calc_cta_btn"])}</a>
      </div>
    </section>

    <!-- MARGIN VS MARKUP -->
    <section id="formulas" class="space-y-6">
      <div class="max-w-3xl space-y-2">
        <h2 class="text-2xl sm:text-3xl font-extrabold text-white">{c["formulas_h2"]}</h2>
        <p class="text-sm text-slate-400">{c["formulas_intro"]}</p>
      </div>
{explain(c["formulas_body"])}
    </section>

    <!-- WHAT THE APP ADDS -->
    <section class="space-y-10">
      <div class="border-b border-brand-border pb-4">
        <span class="text-xs font-bold text-brand-amber uppercase tracking-wider">{e(c["features_kicker"])}</span>
        <h2 class="text-2xl sm:text-3xl font-extrabold text-white mt-1">{c["features_h2"]}</h2>
        <p class="text-sm text-slate-400 mt-2 max-w-3xl">{c["features_intro"]}</p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
{features_html(c)}
      </div>
    </section>

    <!-- WEB vs APP -->
    <section class="space-y-4">
      <h2 class="text-2xl font-extrabold text-white">{c["compare_h2"]}</h2>
      <div class="overflow-x-auto">
        <table class="mp-table">
          <thead><tr><th></th><th>{c["compare_head"][0]}</th><th>{c["compare_head"][1]}</th></tr></thead>
          <tbody>
            {compare_rows(c)}
          </tbody>
        </table>
      </div>
      <p class="text-xs text-slate-400">{c["pricing_note"]}</p>
    </section>

    <!-- SCREENSHOTS -->
    <section class="space-y-6">
      <div class="text-center max-w-xl mx-auto space-y-2">
        <h2 class="text-2xl sm:text-3xl font-extrabold text-white">{c["shots_h2"]}</h2>
      </div>
      <div class="mobile-screenshot-carousel grid grid-cols-1 sm:grid-cols-3 gap-8 pt-4 items-start">
{shots_html(c)}
      </div>
    </section>
{markets_html(code)}
    <!-- FAQ -->
    <section class="space-y-6 max-w-3xl mx-auto">
      <h2 class="text-2xl font-extrabold text-white text-center">{c["faq_h2"]}</h2>
      <div class="space-y-3 text-xs sm:text-sm">
{faq_html(c)}
      </div>
    </section>

    <!-- BOTTOM CTA -->
    <section class="rounded-2xl bg-gradient-to-b from-[#131d31] to-brand-card border border-brand-amber/40 p-8 sm:p-10 text-center space-y-5">
      <h2 class="text-2xl sm:text-3xl font-extrabold text-white">{c["bottom_h2"]}</h2>
      <p class="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto leading-relaxed">{c["bottom_text"]}</p>
      <div>
        <a href="{play}" target="_blank" rel="noopener noreferrer"
           class="js-gp-link inline-flex items-center gap-2.5 bg-brand-amber hover:bg-brand-amberHover text-black font-extrabold text-sm sm:text-base px-8 py-3.5 rounded-xl shadow-lg transition active:scale-95">
          {PLAY_SVG}
          {e(c["bottom_btn"])}
        </a>
      </div>
    </section>

  </main>

  <!-- FOOTER -->
  <footer class="border-t border-brand-border bg-[#0a0f1d] py-8 mt-auto">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
      <div class="text-center sm:text-left space-y-1">
        <p class="font-bold text-white">Margin Pro • {e(c["built_by"])}</p>
        <p>{e(c["support"])}: <a href="mailto:fomichov.developer@gmail.com?subject=Margin%20Pro%20Feedback" class="text-brand-amber hover:underline">fomichov.developer@gmail.com</a></p>
      </div>
      <div class="flex flex-wrap items-center justify-center gap-3 text-xs">
        <a href="../../legal/{c["privacy"]}#margin-pro" target="_blank" rel="noopener noreferrer" class="hover:text-white transition">{e(c["privacy_label"])}</a>
        <span>•</span>
        <a href="{all_apps}" class="hover:text-brand-blue transition">{e(c["all_apps"])} →</a>
      </div>
    </div>
  </footer>

  <!-- Sticky Mobile Bottom CTA Bar (Visible on phones <640px) -->
  <div class="mobile-sticky-cta" role="region" aria-label="Quick install bar">
    <div class="flex items-center gap-2.5 min-w-0">
      <img src="../../assets/icons/margin-pro.webp" alt="Margin Pro" width="40" height="40" class="w-9 h-9 rounded-lg border border-slate-700 bg-slate-900 object-cover shrink-0">
      <div class="truncate">
        <div class="font-bold text-xs text-white truncate">Margin Pro</div>
        <div class="text-[10px] text-slate-400 truncate">{e(c["sticky_sub"])}</div>
      </div>
    </div>
    <a href="{play}" target="_blank" rel="noopener noreferrer"
       class="js-gp-link inline-flex items-center gap-1.5 bg-brand-amber hover:bg-brand-amberHover text-black font-extrabold text-xs px-3.5 py-2.5 rounded-xl shadow-md shrink-0 transition active:scale-95">
      {PLAY_SVG_SM}
      <span>{e(c["sticky_btn"])}</span>
    </a>
  </div>
</body>
</html>
'''


def main():
    repo = sys.argv[1]
    if any(os.path.exists(os.path.join(repo, d)) for d in (".git", "CNAME", "pl/margin-pro", "tr/margin-pro")):
        raise SystemExit("gen.py is outdated: it would remove Polish and Turkish from the Margin Pro pages. "
                         "Edit the HTML instead, or write to an empty folder to compare.")
    for code in ORDER:
        path = os.path.join(repo, code, "margin-pro", "index.html")
        os.makedirs(os.path.dirname(path), exist_ok=True)
        with open(path, "w", encoding="utf-8") as f:
            f.write(render(code))
        print("wrote", path)


if __name__ == "__main__":
    main()
