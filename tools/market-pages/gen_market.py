#!/usr/bin/env python3
"""Generates marketplace calculator pages: fomichovapps.com/<lang>/margin-pro/<slug>/index.html

Usage: python3 gen_market.py /path/to/fomichovapps-repo
Pages: pages/*.py, each defines PAGE (dict). Shared per-language strings: common.py (LC).
The calculator (assets/js/margin-calc.js) reads the JSON preset inside [data-margin-calc].
The worked example is computed here with the same formulas as the app (PricingSolver, no income taxes).
"""
import glob
import html
import importlib.util
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from common import LC, DATE_ISO  # noqa: E402

SITE = "https://fomichovapps.com"
PKG = "com.defun.checkmargins"
PLAY_SVG = ('<svg class="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M3.609 1.814L13.792 12 3.61 22.186a2.41 2.41 0 0 1-.61-.954V2.768c.15-.37.363-.7.61-.954zm11.603 11.604l2.49 2.49-11.232 6.447 8.742-8.937zM4.47 1.253L15.7 7.7l-2.489 2.49L4.47 1.253zm13.149 7.747l2.84 1.63c1.02.585 1.02 1.542 0 2.128l-2.84 1.63-2.12-2.12 2.12-2.268z"/></svg>')
PLAY_SVG_SM = PLAY_SVG.replace('class="w-5 h-5 fill-current"', 'class="w-3.5 h-3.5 fill-current shrink-0"')
UI_LANGS = ["en", "uk", "de", "es", "es-419", "pt", "fr", "id", "hi", "ja", "zh", "ar", "ko", "fa", "ru"]
CLUSTER_DEFAULT = "en-US"


def e(s):
    return html.escape(str(s), quote=True)


def load_pages():
    pages = []
    for path in sorted(glob.glob(os.path.join(HERE, "pages", "*.py"))):
        spec = importlib.util.spec_from_file_location(os.path.basename(path)[:-3], path)
        mod = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(mod)
        p = mod.PAGE
        p["_file"] = os.path.basename(path)
        pages.append(p)
    pages.sort(key=lambda p: (p.get("order", 50), p["id"]))
    return pages


def url(p):
    return f"{SITE}/{p['lang']}/margin-pro/{p['slug']}/"


def path_rel(p):
    return f"{p['lang']}/margin-pro/{p['slug']}/"


def play_url(p):
    camp = "market_" + p["id"]
    ref = f"utm_source%3Dfomichovapps%26utm_medium%3Dmarket_page%26utm_campaign%3D{camp}"
    return (f"https://play.google.com/store/apps/details?id={PKG}&hl={p['play_hl']}"
            f"&referrer={ref}&utm_source=fomichovapps&utm_medium=market_page&utm_campaign={camp}")


# ---------------- math (same as margin-calc.js / PricingSolver, cost + price input) ----------------

def rnd(v, d=2):
    f = 10 ** d
    x = v * f
    r = int(abs(x) * (1 + 1e-12) + 1e-9 + 0.5) / f
    return -r if x < 0 else r


def solve(cost, price, cfg, vat_mode):
    g = 1.0 if vat_mode == "none" else 1 + cfg.get("vatRate", 0) / 100
    f = cfg.get("fee", 0) / 100
    v = cfg.get("feeVat", 0) / 100 if vat_mode == "none" else 0.0
    fixed = cfg.get("fixed", 0)
    ship = cfg.get("shipping", 0)
    R = price / g if vat_mode == "included" else price
    customer = R * g
    alpha = 1 - f * g * (1 + v)
    e_ = fixed * (1 + v) + ship
    fee_amt = f * customer
    profit = alpha * R - cost - e_
    be = 1 - (cost + e_) / (alpha * R)
    return dict(customer=rnd(customer), vat=rnd(customer - R), net=rnd(R), fee=rnd(fee_amt), fixed=rnd(fixed),
                feevat=rnd(v * (fee_amt + fixed)), ship=rnd(ship), cost=rnd(cost), profit=rnd(profit),
                margin=rnd(profit * 100 / R, 1), markup=rnd((R - cost) * 100 / cost, 1) if cost else None,
                breakeven=int(be * 1000 + 1e-9) / 10 if be >= 0 else None)


def fmt_num(v, fmt, digits=2):
    s = f"{abs(v):,.{digits}f}"
    s = s.replace(",", "\x00").replace(".", fmt["dec"]).replace("\x00", fmt["grp"])
    return ("−" if v < 0 else "") + s


def money(v, fmt):
    return fmt["pre"] + fmt_num(v, fmt) + fmt["post"] if v >= 0 else "−" + fmt["pre"] + fmt_num(-v, fmt) + fmt["post"]


def pct(v, fmt, digits=1):
    s = fmt_num(v, fmt, digits)
    if digits and fmt["dec"] in s:
        s = s.rstrip("0").rstrip(fmt["dec"])
    return s + fmt.get("pct", " %")


# ---------------- page parts ----------------

def cluster_of(p, pages):
    if not p.get("cluster"):
        return [p]
    return [q for q in pages if q.get("cluster") == p["cluster"]]


def hreflang_links(p, pages):
    cl = cluster_of(p, pages)
    if len(cl) < 2:
        return ""
    out = [f'  <link rel="alternate" hreflang="{q["hreflang"]}" href="{url(q)}">' for q in cl]
    default = next((q for q in cl if q["hreflang"] == CLUSTER_DEFAULT), cl[0])
    out.append(f'  <link rel="alternate" hreflang="x-default" href="{url(default)}">')
    return "\n".join(out) + "\n"


def lang_menu(p, pages):
    cl = cluster_of(p, pages)
    if len(cl) < 2:
        return ""
    items = []
    for q in cl:
        label = e(q["switch_label"])
        if q is p:
            items.append(f'<li><span class="is-current">{label}</span></li>')
        else:
            items.append(f'<li><a href="../../../{path_rel(q)}" hreflang="{q["hreflang"]}" lang="{q["hreflang"]}">{label}</a></li>')
    return (f'<details class="mp-lang"><summary aria-label="{e(LC[p["lang"]]["lang_label"])}">🌐 {e(p["switch_short"])} ▾</summary>'
            f'<ul>{"".join(items)}</ul></details>')


def strings_of(p):
    """Shared strings of the language, with the page's own `strings` on top."""
    return {**LC[p["lang"]], **p.get("strings", {})}


def m_in(p):
    return p.get("m_in") or LC[p["lang"]].get("m_in", "{m}").format(m=p["market"])


def fee_table(p, c):
    rows = "\n".join(f'            <tr><td>{a}</td><td>{b}</td><td>{n}</td></tr>' for a, b, n in p["fee_rows"])
    h = c["fee_table_head"]
    return (f'          <table class="mp-table mk-feetable"><thead><tr><th>{h[0]}</th><th>{h[1]}</th><th>{h[2]}</th></tr></thead>\n'
            f'          <tbody>\n{rows}\n          </tbody></table>')


def example_block(p, c):
    ex = p["example"]
    cfg = dict(p["cfg"])
    cfg["shipping"] = ex.get("shipping", cfg.get("shipping", 0))
    vm = ex.get("vatMode", cfg.get("vatMode", "none"))
    r = solve(ex["cost"], ex["price"], cfg, vm)
    fmt = p["fmt"]
    L = c["wf"]
    rows = [(L["customer"], money(r["customer"], fmt))]
    if vm != "none":
        rows.append((L["vat"].format(rate=pct(cfg["vatRate"], fmt, 0), vat=p.get("vat_term", L.get("vat_term", ""))), "−" + money(r["vat"], fmt)))
    rows.append((L["fee"].format(rate=pct(cfg["fee"], fmt, 2)), "−" + money(r["fee"], fmt)))
    if r["fixed"]:
        rows.append((L["fixed"], "−" + money(r["fixed"], fmt)))
    if r["feevat"]:
        rows.append((L["feevat"].format(rate=pct(cfg["feeVat"], fmt, 0)), "−" + money(r["feevat"], fmt)))
    if r["ship"]:
        rows.append((L["ship"], "−" + money(r["ship"], fmt)))
    rows.append((L["cost"], "−" + money(r["cost"], fmt)))
    body = "\n".join(f'              <tr><td>{e(a)}</td><td>{b}</td></tr>' for a, b in rows)
    loss = " is-loss" if r["profit"] < 0 else ""
    total = f'              <tr class="is-total{loss}"><td>{e(L["profit"])}</td><td>{("+" if r["profit"] > 0 else "") + money(r["profit"], fmt)}</td></tr>'
    stats = L["stats"].format(margin=pct(r["margin"], fmt), markup=pct(r["markup"], fmt) if r["markup"] is not None else "—",
                              be=pct(r["breakeven"], fmt) if r["breakeven"] is not None else "—")
    # values usable in the prose: {profit} {margin} {fee} {feevat} {customer} {breakeven} {net} {vat}
    vals = {k: (money(v, fmt) if k in ("customer", "vat", "net", "fee", "fixed", "feevat", "ship", "cost", "profit") else (pct(v, fmt) if v is not None else "—"))
            for k, v in r.items()}
    intro = p["example_intro"].format(**vals)
    after = p["example_after"].format(**vals)
    return r, f'''      <div class="mk-example">
        <div class="mp-xcard mp-prose">
          {intro}
          <table class="mk-wf"><tbody>
{body}
{total}
          </tbody></table>
          <p class="mk-src">{stats}</p>
        </div>
        <div class="mp-xcard mp-prose">
          {after}
        </div>
      </div>'''


def tips_html(p):
    return "\n".join(f'''        <div class="mp-xcard mp-prose">
          <h3>{t}</h3>
          <p>{x}</p>
        </div>''' for t, x in p["tips"])


def faq_items(p):
    out = []
    for q, a in p["faq"]:
        plain = " ".join(re.sub(r"<[^>]+>", "", a).replace("&nbsp;", " ").replace("&amp;", "&").split())
        out.append((q, a, plain))
    return out


def faq_html(items):
    return "\n".join(f'''        <div class="bg-brand-card border border-brand-border rounded-xl p-5 space-y-2">
          <h3 class="font-bold text-white text-sm sm:text-base">{e(q)}</h3>
          <p class="text-slate-300 leading-relaxed">{a}</p>
        </div>''' for q, a, _ in items)


def features_html(p, c):
    cards = []
    for icon, title, text in c["app_features"]:
        cards.append(f'''        <div class="bg-brand-card border border-brand-border rounded-2xl p-6 space-y-3 hover:border-slate-700 transition">
          <div class="feat-ico">{icon}</div>
          <h3 class="text-base font-bold text-white">{title.format(m=p["market"], m_in=m_in(p))}</h3>
          <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">{text.format(m=p["market"], m_in=m_in(p))}</p>
        </div>''')
    return "\n".join(cards)


def shots_html(p, c):
    out = []
    for key, caption in c["shot_captions"]:
        src = f'../../../assets/margin-pro/screen-{key}-{c["shots"]}.webp'
        out.append(f'''        <div class="space-y-3 text-center flex flex-col items-center">
          <div class="w-full max-w-[300px] flex items-center justify-center">
            <img width="1410" height="2968" loading="lazy" decoding="async" src="{src}" alt="{e(caption)}" class="w-full h-auto drop-shadow-xl select-none">
          </div>
          <p class="text-xs font-semibold text-slate-300">{e(caption)}</p>
        </div>''')
    return "\n".join(out)


def related_html(p, pages):
    c = strings_of(p)
    same = [q for q in pages if q["lang"] == p["lang"] and q is not p]
    items = []
    main = c["main_page"]
    items.append(f'<li><a href="../../../{main}">{e(c["related_main"])}</a></li>')
    for q in same:
        items.append(f'<li><a href="../../../{path_rel(q)}">{e(q["link_label"])} <span>{e(q["link_note"])}</span></a></li>')
    return "\n          ".join(items)


def json_ld(p, faq):
    c = strings_of(p)
    u = url(p)
    graph = [
        {"@type": "Person", "@id": f"{SITE}/#developer", "name": "Maksym Fomichov",
         "jobTitle": "Android Developer & Software Engineer", "url": f"{SITE}/en/",
         "sameAs": ["https://play.google.com/store/apps/dev?id=5082361350201276993"]},
        {"@type": "WebPage", "@id": u, "url": u, "name": p["title"], "description": p["description"],
         "inLanguage": p["hreflang"], "dateModified": p.get("date_iso", DATE_ISO), "isPartOf": {"@type": "WebSite", "name": "Maksym Fomichov Apps", "url": f"{SITE}/"},
         "about": {"@type": "Thing", "name": p["market"]}, "breadcrumb": {"@id": f"{u}#breadcrumb"},
         "mainEntity": {"@id": f"{u}#calculator"}},
        {"@type": "BreadcrumbList", "@id": f"{u}#breadcrumb", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Maksym Fomichov Apps", "item": f"{SITE}/{c['home']}/"},
            {"@type": "ListItem", "position": 2, "name": "Margin Pro", "item": f"{SITE}/{c['main_page']}"},
            {"@type": "ListItem", "position": 3, "name": p["crumb"], "item": u}]},
        {"@type": "WebApplication", "@id": f"{u}#calculator", "name": p["webapp_name"], "url": f"{u}#calculator",
         "applicationCategory": "BusinessApplication", "applicationSubCategory": "Calculator",
         "operatingSystem": "Any (web browser)", "inLanguage": p["hreflang"], "isAccessibleForFree": True,
         "description": p["webapp_desc"], "offers": {"@type": "Offer", "price": "0", "priceCurrency": p["cfg"]["currency"]},
         "author": {"@id": f"{SITE}/#developer"}},
        {"@type": "MobileApplication", "@id": f"{SITE}/en/margin-pro/#app", "name": "Margin Pro: Margin Calculator",
         "operatingSystem": "Android", "applicationCategory": "BusinessApplication", "inLanguage": UI_LANGS,
         "url": f"{SITE}/{c['main_page']}", "installUrl": f"https://play.google.com/store/apps/details?id={PKG}",
         "image": f"{SITE}/assets/icons/margin-pro.png",
         "screenshot": [f"{SITE}/assets/margin-pro/screen-{n}-{c['shots']}.png" for n in ("main", "chart", "history")],
         "description": c["app_desc"], "softwareVersion": "3.3.0", "author": {"@id": f"{SITE}/#developer"},
         "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD", "availability": "https://schema.org/InStock",
                    "url": f"https://play.google.com/store/apps/details?id={PKG}"}},
        {"@type": "FAQPage", "@id": f"{u}#faq", "mainEntity": [
            {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": plain}} for q, _, plain in faq]},
    ]
    return json.dumps({"@context": "https://schema.org", "@graph": graph}, ensure_ascii=False, indent=2)


def calc_config(p):
    cfg = {"id": p["id"], "market": p["market"]}
    cfg.update(p["cfg"])
    cfg["example"] = {"cost": p["example"]["cost"], "price": p["example"]["price"]}
    if "shipping" in p["example"]:
        cfg["shipping"] = p["example"]["shipping"]
    s = json.dumps(cfg, ensure_ascii=False)
    return s.replace("</", "<\\/")


def render(p, pages):
    c = strings_of(p)
    faq = faq_items(p)
    play = play_url(p)
    _, example = example_block(p, c)
    home = f"../../../{c['home']}/"
    main = f"../../../{c['main_page']}"
    lm = lang_menu(p, pages)
    return f'''<!DOCTYPE html>
<html lang="{p["hreflang"]}" class="scroll-smooth">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{e(p["title"])}</title>
  <meta name="description" content="{e(p["description"])}">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
  <meta name="theme-color" content="#111827">
  <meta name="author" content="Maksym Fomichov">

  <link rel="canonical" href="{url(p)}">
{hreflang_links(p, pages)}  <link rel="manifest" href="../../../manifest.webmanifest">
  <link rel="icon" type="image/png" href="../../../assets/icons/favicon.png">
  <link rel="apple-touch-icon" href="../../../assets/icons/margin-pro.png">

  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Maksym Fomichov Apps">
  <meta property="og:locale" content="{p["og_locale"]}">
  <meta property="og:title" content="{e(p["og_title"])}">
  <meta property="og:description" content="{e(p["description"])}">
  <meta property="og:url" content="{url(p)}">
  <meta property="og:image" content="{SITE}/assets/cover.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="675">
  <meta property="og:image:alt" content="{e(p["og_title"])}">
  <meta property="article:modified_time" content="{p.get("date_iso", DATE_ISO)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="{e(p["og_title"])}">
  <meta name="twitter:description" content="{e(p["description"])}">
  <meta name="twitter:image" content="{SITE}/assets/cover.jpg">

  <script type="application/ld+json">
{json_ld(p, faq)}
  </script>

  <link rel="stylesheet" href="../../../assets/css/comfort-theme.css">
  <script src="../../../assets/js/site-core.js"></script>
  <link rel="stylesheet" href="../../../assets/css/margin-calc.css">
  <script src="../../../assets/js/margin-calc.js" defer></script>
  <link rel="stylesheet" href="../../../assets/css/tailwind.css">
</head>
<body data-app="margin-pro" class="has-mobile-cta bg-brand-dark text-slate-100 font-sans antialiased selection:bg-amber-400 selection:text-black min-h-screen flex flex-col">

  <header class="border-b border-brand-border bg-[#0a0f1d] sticky top-0 z-50">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
      <div class="flex items-center gap-3">
        <a href="{main}" class="text-xs font-semibold text-slate-400 hover:text-white transition flex items-center gap-1.5 mr-2">
          ← <span class="hidden sm:inline">{e(c["back_main"])}</span>
        </a>
        <div class="h-4 w-px bg-slate-800 hidden sm:block"></div>
        <a href="{main}" class="flex items-center gap-2.5">
          <img width="512" height="512" src="../../../assets/icons/margin-pro.webp" alt="Margin Pro"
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
        <button type="button" class="theme-toggle-btn js-theme-toggle" aria-label="{e(c["theme_label"])}"></button>
        {lm}
      </div>
    </div>
  </header>

  <main class="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-20 flex-grow w-full space-y-16">

    <!-- HERO -->
    <section class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
      <div class="lg:col-span-7 space-y-6 text-center lg:text-left">
        <h1 class="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
          {p["h1"]} <br>
          <span class="text-brand-amber">{p["h1_accent"]}</span>
        </h1>
        <p class="hero-for">{p["badge"]}</p>
        <p class="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto lg:mx-0">
          {p["lead"]}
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
            {"".join(f'<span class="flex items-center gap-1.5"><span class="text-brand-emerald">✓</span> {x}</span>' for x in p["pills"])}
          </div>
        </div>
      </div>
      <div class="lg:col-span-5 flex justify-center">
        <div class="w-full max-w-[300px] sm:max-w-[330px] flex items-center justify-center">
          <img width="1410" height="2968" fetchpriority="high" decoding="async" src="../../../assets/margin-pro/screen-main-{c["shots"]}.webp"
               alt="{e(p["hero_alt"])}" class="w-full h-auto drop-shadow-2xl select-none">
        </div>
      </div>
    </section>

    <!-- CALCULATOR -->
    <section id="calculator" class="mc-calc" aria-labelledby="calculator-title">
      <h2 id="calculator-title" class="mc-title">{p["calc_h2"]}</h2>
      <p class="mc-sub">{p["calc_sub"]}</p>
      <div class="mc-app" data-margin-calc>
        <script type="application/json">{calc_config(p)}</script>
        <noscript><p>{c["noscript"]}</p></noscript>
      </div>
      <div class="mc-cta">
        <p>{p["cta_text"]}</p>
        <a href="{play}" target="_blank" rel="noopener noreferrer" class="js-gp-link mc-cta-btn">{e(p["cta_btn"])}</a>
      </div>
    </section>

    <!-- FEES -->
    <section id="fees" class="space-y-6">
      <div class="max-w-3xl space-y-2">
        <h2 class="text-2xl sm:text-3xl font-extrabold text-white">{p["fees_h2"]}</h2>
        <p class="text-sm text-slate-400">{p["fees_intro"]}</p>
      </div>
      <div class="mk-example">
        <div class="mp-xcard">
          <div class="overflow-x-auto">
{fee_table(p, c)}
          </div>
          <p class="mk-src">{p["fees_source"]}</p>
        </div>
        <div class="mp-xcard mp-prose">
          {p["fees_body"]}
        </div>
      </div>
    </section>

    <!-- EXAMPLE -->
    <section id="example" class="space-y-6">
      <h2 class="text-2xl sm:text-3xl font-extrabold text-white">{p["example_h2"]}</h2>
{example}
    </section>

    <!-- TIPS -->
    <section class="space-y-6">
      <h2 class="text-2xl sm:text-3xl font-extrabold text-white">{p["tips_h2"]}</h2>
      <div class="mk-tips">
{tips_html(p)}
      </div>
    </section>

    <!-- APP -->
    <section class="space-y-10">
      <div class="border-b border-brand-border pb-4">
        <span class="text-xs font-bold text-brand-amber uppercase tracking-wider">{e(c["app_kicker"])}</span>
        <h2 class="text-2xl sm:text-3xl font-extrabold text-white mt-1">{c["app_h2"].format(m=p["market"], m_in=m_in(p))}</h2>
        <p class="text-sm text-slate-400 mt-2 max-w-3xl">{c["app_intro"].format(m=p["market"], m_in=m_in(p))}</p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
{features_html(p, c)}
      </div>
      <div class="mobile-screenshot-carousel grid grid-cols-1 sm:grid-cols-3 gap-8 pt-4 items-start">
{shots_html(p, c)}
      </div>
    </section>

    <!-- FAQ -->
    <section class="space-y-6 max-w-3xl mx-auto">
      <h2 class="text-2xl font-extrabold text-white text-center">{c["faq_h2"]}</h2>
      <div class="space-y-3 text-xs sm:text-sm">
{faq_html(faq)}
      </div>
    </section>

    <!-- RELATED -->
    <section class="space-y-4">
      <h2 class="text-xl sm:text-2xl font-extrabold text-white">{c["related_h2"]}</h2>
      <ul class="mk-related">
          {related_html(p, pages)}
      </ul>
    </section>

    <!-- BOTTOM CTA -->
    <section class="rounded-2xl bg-gradient-to-b from-[#131d31] to-brand-card border border-brand-amber/40 p-8 sm:p-10 text-center space-y-5">
      <h2 class="text-2xl sm:text-3xl font-extrabold text-white">{c["bottom_h2"].format(m=p["market"], m_in=m_in(p))}</h2>
      <p class="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto leading-relaxed">{c["bottom_text"].format(m=p["market"], m_in=m_in(p))}</p>
      <div>
        <a href="{play}" target="_blank" rel="noopener noreferrer"
           class="js-gp-link inline-flex items-center gap-2.5 bg-brand-amber hover:bg-brand-amberHover text-black font-extrabold text-sm sm:text-base px-8 py-3.5 rounded-xl shadow-lg transition active:scale-95">
          {PLAY_SVG}
          {e(c["bottom_btn"])}
        </a>
      </div>
      <p class="text-xs text-slate-400 max-w-xl mx-auto">{c["disclaimer"]}</p>
    </section>

  </main>

  <footer class="border-t border-brand-border bg-[#0a0f1d] py-8 mt-auto">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
      <div class="text-center sm:text-left space-y-1">
        <p class="font-bold text-white">Margin Pro • {e(c["built_by"])}</p>
        <p>{e(c["support"])}: <a href="mailto:fomichov.developer@gmail.com?subject=Margin%20Pro%20Feedback" class="text-brand-amber hover:underline">fomichov.developer@gmail.com</a></p>
      </div>
      <div class="flex flex-wrap items-center justify-center gap-3 text-xs">
        <a href="../../../legal/{c["privacy"]}#margin-pro" target="_blank" rel="noopener noreferrer" class="hover:text-white transition">{e(c["privacy_label"])}</a>
        <span>•</span>
        <a href="{home}" class="hover:text-brand-blue transition">{e(c["all_apps"])} →</a>
      </div>
    </div>
  </footer>

  <div class="mobile-sticky-cta" role="region" aria-label="Quick install bar">
    <div class="flex items-center gap-2.5 min-w-0">
      <img src="../../../assets/icons/margin-pro.webp" alt="Margin Pro" width="40" height="40" class="w-9 h-9 rounded-lg border border-slate-700 bg-slate-900 object-cover shrink-0">
      <div class="truncate">
        <div class="font-bold text-xs text-white truncate">Margin Pro</div>
        <div class="text-[10px] text-slate-400 truncate">{e(c["sticky_sub"].format(m=p["market"], m_in=m_in(p)))}</div>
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


REQUIRED = ["id", "lang", "hreflang", "og_locale", "play_hl", "slug", "market", "title", "description", "og_title", "crumb",
            "webapp_name", "webapp_desc", "badge", "h1", "h1_accent", "lead", "pills", "hero_alt", "calc_h2", "calc_sub",
            "cta_text", "cta_btn", "fees_h2", "fees_intro", "fee_rows", "fees_body", "fees_source", "example_h2", "example",
            "example_intro", "example_after", "tips_h2", "tips", "faq", "cfg", "fmt", "link_label", "link_note"]


def check(p):
    missing = [k for k in REQUIRED if k not in p]
    if missing:
        raise SystemExit(f"{p.get('_file')}: missing {missing}")
    if p.get("cluster") and not (p.get("switch_label") and p.get("switch_short")):
        raise SystemExit(f"{p['_file']}: cluster page needs switch_label and switch_short")
    if len(p["title"]) > 70:
        print(f"  warn {p['id']}: title {len(p['title'])} chars")
    if not 110 <= len(p["description"]) <= 165:
        print(f"  warn {p['id']}: description {len(p['description'])} chars")


def main():
    repo = sys.argv[1]
    pages = load_pages()
    for p in pages:
        check(p)
    for p in pages:
        path = os.path.join(repo, p["lang"], "margin-pro", p["slug"], "index.html")
        os.makedirs(os.path.dirname(path), exist_ok=True)
        with open(path, "w", encoding="utf-8") as f:
            f.write(render(p, pages))
        print("wrote", path)
    with open(os.path.join(HERE, "pages.json"), "w", encoding="utf-8") as f:
        json.dump([{k: p[k] for k in ("id", "lang", "hreflang", "slug", "market", "link_label", "link_note", "cluster", "title")
                    if k in p} | {"url": url(p)} for p in pages], f, ensure_ascii=False, indent=1)


if __name__ == "__main__":
    main()
