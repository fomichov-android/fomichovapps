PAGE = dict(
    id="de_kaufland", order=12, lang="de", hreflang="de-DE", og_locale="de_DE", play_hl="de",
    slug="kaufland-gebuehren-rechner", market="Kaufland.de",
    link_label="Kaufland.de Gebührenrechner", link_note="13 % Provision, 39,95 € / Monat",
    title="Kaufland Gebühren Rechner 2026: Provision, Gewinn & Marge",
    description="Kaufland Gebühren Rechner für Kaufland.de: Verkaufsprovision vom Bruttopreis inkl. Versand, MwSt. und Versandkosten abziehen und Gewinn pro Verkauf sehen.",
    og_title="Kaufland.de Gebührenrechner: Gewinn nach Provision und MwSt.",
    crumb="Kaufland Gebührenrechner",
    webapp_name="Kaufland.de Gebührenrechner",
    webapp_desc="Online-Rechner für Händler auf dem Kaufland Marktplatz: Verkaufsprovision, MwSt., Versand und Einkaufspreis ergeben Gewinn, Marge, Aufschlag und den Rabatt bis zum Break-even.",
    badge="Kaufland.de · Stand Dezember 2026",
    h1="Kaufland Gebühren Rechner:", h1_accent="Was dir pro Verkauf bleibt",
    lead="Der Kaufland Gebühren Rechner zeigt dir, wie viel Gewinn nach Verkaufsprovision, MwSt. und Versand übrig bleibt. Vorbelegt sind 13 % Provision, der Satz für alle Kategorien ohne eigene Regel. Hat deine Kategorie einen anderen Satz, änderst du ihn mit einem Klick.",
    pills=["13 % Provision vorbelegt", "Provision auf Brutto plus Versand", "Kostenlos, ohne Anmeldung"],
    hero_alt="Margin Pro App: Marge für Kaufland.de berechnen",
    calc_h2="Kaufland Gebühren Rechner für Kaufland.de",
    calc_sub="Provision und MwSt. sind für Kaufland.de vorbelegt. Trage als Verkaufspreis den Bruttopreis samt Versand ein, den der Kunde zahlt, und unter Versand deine eigenen Versandkosten.",
    cta_text="In der App Margin Pro ist Kaufland als Vorlage gespeichert, zusammen mit Amazon.de, eBay.de, Etsy und über 20 weiteren Marktplätzen, damit du Preise direkt vergleichen kannst.",
    cta_btn="App kostenlos laden",
    fees_h2="Welche Gebühren nimmt Kaufland.de?",
    fees_intro="Kaufland verlangt eine monatliche Grundgebühr und pro Verkauf eine Verkaufsprovision. Die Provision ist ein Prozentsatz vom Bruttoverkaufspreis einschließlich Versand und liegt je nach Kategorie zwischen 7 und 16 %.",
    fee_rows=[
        ("Verkaufsprovision", "13 %", "Alle anderen Kategorien, vom Bruttopreis inkl. Versand, zzgl. MwSt."),
        ("Andere Kategorien", "7–16 %", "Zum Beispiel Computer und Unterhaltungselektronik 7 %, Garten 14 %, Schmuck 16 %"),
        ("Medien", "13 % + 0,70 €", "Fester Betrag pro Artikel zusätzlich zur Provision"),
        ("Grundgebühr Basic", "39,95 € / Monat", "Zzgl. MwSt., pro Monat und nicht pro Bestellung"),
        ("Grundgebühr Plus", "59,95 € / Monat", "Zzgl. MwSt., monatlich kündbar"),
    ],
    fees_source="Stand der Sätze: 12.12.2026, aus den Vorlagen der App Margin Pro, abgeglichen mit den Konditionen im Kaufland Händler-Infobereich. Maßgeblich ist die aktuelle Gebührenübersicht von Kaufland.",
    fees_body="""<h3>Provision auf Brutto plus Versand</h3>
          <p>Kaufland rechnet die Provision vom Bruttoverkaufspreis einschließlich Versandkosten. Bei 49,99 € Preis und 4,95 € Versand zahlst du 13 % auf 54,94 €. Trage im Rechner deshalb immer den Betrag ein, den der Kunde insgesamt bezahlt.</p>
          <h3>Grundgebühr auf die Stückzahl verteilen</h3>
          <p>Die Grundgebühr von 39,95 € fällt jeden Monat an, egal wie viel du verkaufst. Willst du sie einrechnen, teile sie durch deine Verkäufe im Monat und trage das Ergebnis im Feld Fixgebühr ein. Bei 80 Verkäufen sind das rund 0,50 € pro Bestellung.</p>
          <h3>MwSt. auf die Provision</h3>
          <p>Provision und Grundgebühr kommen zzgl. MwSt. Mit USt-IdNr. ziehst du sie als Vorsteuer ab. Als Kleinunternehmer wählst du <strong>Ohne MwSt.</strong>, dann rechnet der Rechner 19 % MwSt. auf die Provision als Kosten ein.</p>""",
    example_h2="Beispiel: Tischleuchte für 59,99 € auf Kaufland.de",
    example=dict(cost=22, price=59.99, vatMode="included", shipping=5.90),
    example_intro="<p>Du verkaufst eine Tischleuchte aus der Kategorie Lampen &amp; Leuchten (13 %) für 59,99 € inklusive 19 % MwSt. und Versand. Im Einkauf kostet sie 22 € netto, der Versand kostet dich 5,90 €. So sieht die Rechnung aus:</p>",
    example_after="""<h3>Was das Beispiel zeigt</h3>
          <p>Von {customer} bleiben dir {profit} Gewinn, die Marge auf den Nettoerlös liegt bei {margin}. Die Provision von {fee} ist der größte Abzug nach der MwSt. und deinem Einkauf.</p>
          <p>Die Grundgebühr ist hier noch nicht drin. Verkaufst du im Monat 80 Artikel, kommen rund 0,50 € pro Stück dazu. Bei 20 Verkäufen wären es schon rund 2 €, dann lohnt sich ein Blick auf die Stückzahl.</p>
          <p>Gibst du Rabatt, sinkt die Provision mit dem Preis. Bis zu einem Rabatt von etwa {breakeven} machst du mit diesem Artikel keinen Verlust.</p>""",
    tips_h2="So rechnest du auf Kaufland richtig",
    tips=[
        ("Satz der Kategorie eintragen", "Elektronik kostet 7 %, Kleidung, Küche und Tierbedarf 14 %, Schmuck 16 %. Trage den Satz deiner Kategorie im Feld Gebühr ein, bevor du einen Preis festlegst."),
        ("Grundgebühr pro Stück", "Teile die monatliche Grundgebühr durch deine erwarteten Verkäufe und trage den Betrag als Fixgebühr ein. So siehst du, ab welcher Menge sich der Marktplatz für dich rechnet."),
        ("Gutscheine einrechnen", "Jede Einlösung eines Gutscheins kostet 0,49 € bei Artikeln unter 100 € und 0,99 € ab 100 €. Rechne den Betrag als Fixgebühr dazu, wenn du mit Gutscheinen arbeitest."),
    ],
    faq=[
        ("Wie hoch sind die Kaufland Gebühren 2026?", "Händler zahlen auf Kaufland.de eine Grundgebühr von 39,95 € (Basic) oder 59,95 € (Plus) pro Monat und eine Verkaufsprovision zwischen 7 und 16 % je nach Kategorie. Für alle anderen Kategorien gilt 13 %, für Medien zusätzlich 0,70 € pro Artikel. Alle Beträge verstehen sich zzgl. MwSt."),
        ("Wird die Provision vom Brutto- oder Nettopreis berechnet?", "Vom Bruttoverkaufspreis einschließlich Versandkosten. Die Provision ist also in Euro höher, als wenn du den Prozentsatz vom Nettopreis rechnest."),
        ("Wie nutze ich den Kaufland Gebühren Rechner?", "Gib Einkaufspreis und Verkaufspreis ein, oder Einkaufspreis und gewünschte Marge. Passe bei Bedarf den Provisionssatz deiner Kategorie an und trage deine Versandkosten ein. Der Rechner zeigt Gewinn, Marge, Aufschlag und den maximalen Rabatt."),
        ("Wie rechne ich die monatliche Grundgebühr ein?", "Teile sie durch die Zahl deiner Verkäufe im Monat und trage das Ergebnis im Feld Fixgebühr ein. Bei 39,95 € und 100 Verkäufen sind das rund 0,40 € pro Bestellung."),
        ("Gibt es den Rechner auch als App?", "Ja. Margin Pro für Android ist kostenlos, funktioniert offline und hat Vorlagen für Kaufland, Amazon.de, eBay.de, Etsy und viele weitere Marktplätze, dazu eine Rabatttabelle und einen Verlauf."),
    ],
    cfg=dict(fee=13, fixed=0, feeVat=19, shipping=0, currency="EUR", symbol="€", vatRate=19, vatMode="included",
             note="Grundgebühr 39,95 € / Monat: auf die Stückzahl verteilt im Feld Fixgebühr eintragen. Medien + 0,70 €."),
    fmt=dict(pre="", post=" €", dec=",", grp=".", pct=" %"),
)
