# Task for Gemini: translate the fomichovapps.com home page (SEO)

Input: home-en-strings.json — 140 strings of https://fomichovapps.com/en/ (keys s001…s140, field "en", field "kind" says where the string sits: text, meta:description, img@alt, a@aria-label …).

Output: one file per language, same keys, same order, value = translated string only:
home-es.json, home-de.json, home-fr.json, home-pt.json, home-pl.json
(es = Spanish for Latin America, mainly Mexico and Argentina; pt = Brazilian Portuguese)

Rules:
1. Natural marketing language for sellers, small business owners and shoppers, not word-for-word.
2. Keep unchanged: app names (Margin Pro, Linear Cutting, MoverERP, Price Comparator, Super Loto, Expense Sheet, Phrasal Verbs, Get It, Multiply Sweeper), brand names (Google Play, Amazon, eBay, Etsy, Mercado Libre, OLX …), numbers, %, currency signs, symbols like ✓ → ↓ •, the person name "Maksym Fomichov".
3. <title> string ("text" that ends with "| Maksym Fomichov"): max 60 characters. meta:description and og/twitter description: max 155 characters. Use the words people search in that language, e.g. es "calculadora de margen", "precio por kilo"; de "Margenrechner", "Kilopreis"; fr "calcul de marge", "prix au kilo"; pt "calculadora de margem", "preço por quilo"; pl "kalkulator marży", "cena za kilogram".
4. Valid JSON, UTF-8, no comments, no extra keys, no empty values.
5. At the end print a short list of strings where you were unsure.

Run at the highest reasoning level.
