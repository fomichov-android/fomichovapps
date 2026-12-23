# Page generators

Python 3, no dependencies. They write HTML files and never publish anything: publishing is a merge to `main`, only when Maksym says so.

| Folder | Makes | State |
|---|---|---|
| `market-pages/` | the 23 marketplace fee calculators in `<lang>/margin-pro/<slug>/` | In use. Its output is the same as the pages on the site |
| `margin-pro-pages/` | `<lang>/margin-pro/index.html` in en, uk, es, pt, de, fr | **Outdated, reference only.** It does not know Polish and Turkish, so it refuses to write into the site. Edit those pages as HTML |

## Marketplace calculators

Change the rates or texts in `market-pages/pages/<id>.py`, not in the HTML, because the next run overwrites the HTML. The check date
shown on the pages is in `market-pages/common.py` and in `fees_source` of each page.

```
python3 tools/market-pages/gen_market.py .
git diff --stat
```

`market-pages/BRIEF.md` explains the fields and the rules for texts and rates. The generator does not touch `sitemap.xml`, so add new pages there by hand.
All other pages of the site have no generator.
