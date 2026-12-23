PAGE = dict(
    id="de_etsy", order=13, lang="de", hreflang="de-DE", og_locale="de_DE", play_hl="de",
    slug="etsy-gebuehren-rechner", market="Etsy", cluster="etsy",
    switch_label="Deutschland · Etsy (EUR)", switch_short="DE",
    link_label="Etsy Gebührenrechner (Deutschland)", link_note="10,5 % + 0,30 € pro Bestellung",
    title="Etsy Gebühren Rechner 2026: Gewinn für Shops in Deutschland",
    description="Etsy Gebühren Rechner für Shops in Deutschland: Transaktionsgebühr, Zahlungsabwicklung, MwSt. und Versand abziehen und den Gewinn pro Verkauf sofort sehen.",
    og_title="Etsy Gebührenrechner Deutschland: Was bleibt nach Gebühren?",
    crumb="Etsy Gebührenrechner",
    webapp_name="Etsy Gebührenrechner (Deutschland)",
    webapp_desc="Online-Rechner für Etsy-Shops mit Bankkonto in Deutschland: Transaktions- und Zahlungsgebühr, MwSt., Versand und Materialkosten ergeben Gewinn, Marge und Aufschlag.",
    badge="Etsy · Deutschland · Stand Dezember 2026",
    h1="Etsy Gebühren Rechner:", h1_accent="Gewinn pro Bestellung",
    lead="Dieser Etsy Gebühren Rechner ist auf Shops mit Bankkonto in Deutschland eingestellt. Er zieht 6,5 % Transaktionsgebühr und 4 % plus 0,30 € für die Zahlungsabwicklung vom Betrag samt Versand ab, dazu MwSt. und deine Versandkosten, und zeigt, was dir bleibt.",
    pills=["10,5 % + 0,30 € vorbelegt", "Gebühr auf Preis plus Versand", "Mit und ohne MwSt."],
    hero_alt="Margin Pro App: Gewinn für einen Etsy-Shop berechnen",
    calc_h2="Etsy Gebühren Rechner für Deutschland",
    calc_sub="Gebühren und MwSt. sind für Etsy-Shops mit deutschem Bankkonto vorbelegt. Trage als Verkaufspreis ein, was der Käufer für Artikel und Versand zahlt. Kleinunternehmer stellen auf Ohne MwSt.",
    cta_text="In der App Margin Pro ist Etsy als Vorlage gespeichert, zusammen mit über 25 weiteren Marktplätzen. So vergleichst du schnell, wo sich ein Artikel am besten verkauft.",
    cta_btn="App kostenlos laden",
    fees_h2="Welche Gebühren nimmt Etsy in Deutschland?",
    fees_intro="Pro Verkauf zahlst du zwei Gebühren: die Transaktionsgebühr von 6,5 % und die Gebühr für die Zahlungsabwicklung von 4 % plus 0,30 €. Beide fallen auf den Artikelpreis plus Versand an. Dazu kommt die Einstellgebühr von 0,20 US-Dollar pro Angebot.",
    fee_rows=[
        ("Transaktionsgebühr", "6,5 %", "Vom angezeigten Preis plus Versand und Geschenkverpackung"),
        ("Zahlungsabwicklung", "4 % + 0,30 €", "Bankkonto in Deutschland, vom Gesamtbetrag inkl. Versand und MwSt."),
        ("Im Rechner zusammen", "10,5 % + 0,30 €", "Pro Bestellung"),
        ("Einstellgebühr", "0,20 $", "Pro Angebot für 4 Monate, bei mehreren Stück nach jedem Verkauf erneut fällig"),
        ("MwSt. auf Etsy-Gebühren", "19 %", "Nur wenn du sie nicht als Vorsteuer zurückholst"),
    ],
    fees_source="Stand der Sätze: 12.12.2026, aus den Vorlagen der App Margin Pro, abgeglichen mit der Gebührenrichtlinie von Etsy und der Etsy-Hilfe zur Zahlungsabwicklung. Maßgeblich ist die aktuelle Gebührenrichtlinie von Etsy.",
    fees_body="""<h3>Gebühren auch auf den Versand</h3>
          <p>Etsy rechnet Transaktionsgebühr und Zahlungsgebühr nicht nur vom Artikelpreis, sondern auch vom Versand, den der Käufer zahlt. Bei 28 € Artikelpreis und 5,90 € Versand fallen die 10,5 % also auf 33,90 € an. Trage im Rechner den Gesamtbetrag ein.</p>
          <h3>Einstellgebühr in US-Dollar</h3>
          <p>Jedes Angebot kostet 0,20 $ und läuft vier Monate. Verkaufst du ein Angebot mit mehreren Stück, erneuert Etsy es nach jedem Verkauf für weitere 0,20 $. Der Rechner enthält diese Gebühr nicht. Rechne sie in Euro um und addiere sie im Feld Fixgebühr zu den 0,30 €, wenn du genau rechnen willst.</p>
          <h3>Kleinunternehmer und MwSt. auf Gebühren</h3>
          <p>Viele Etsy-Shops in Deutschland sind Kleinunternehmer nach § 19 UStG. Dann berechnest du keine MwSt. im Preis, aber Etsy kann MwSt. auf seine Gebühren erheben, die du nicht zurückholst. Wähle <strong>Ohne MwSt.</strong>, und der Rechner zieht 19 % MwSt. auf die Gebühren ab.</p>""",
    example_h2="Beispiel: Keramiktasse für 28 € plus 5,90 € Versand",
    example=dict(cost=7, price=33.90, vatMode="included", shipping=5.20),
    example_intro="<p>Du verkaufst eine handgemachte Keramiktasse für 28 € und verlangst 5,90 € Versand. Der Käufer zahlt {customer} inklusive 19 % MwSt. Ton, Glasur und Brand kosten dich 7 €, das Paket kostet dich 5,20 €. So sieht die Rechnung aus:</p>",
    example_after="""<h3>Was das Beispiel zeigt</h3>
          <p>Von {customer} bleiben dir {profit} Gewinn, die Marge auf den Nettoerlös liegt bei {margin}. Etsy bekommt {fee} plus {fixed}. Deine Arbeitszeit steckt im Gewinn, denn der Rechner kennt nur Material und Versand.</p>
          <p>Die Einstellgebühr von 0,20 $ ist hier nicht enthalten. Bei einem Artikel in diesem Preisbereich ändert sie den Gewinn nur um wenige Cent.</p>
          <p>Bei einem Rabatt sinken auch die Etsy-Gebühren. Bis zu einem Rabatt von etwa {breakeven} auf Artikel plus Versand machst du keinen Verlust, deine Arbeitszeit nicht mitgerechnet.</p>""",
    tips_h2="So bleibt mehr von jedem Etsy-Verkauf",
    tips=[
        ("Arbeitszeit einpreisen", "Trage im Feld Einkaufspreis nicht nur das Material ein, sondern auch einen Stundensatz für deine Arbeit. Dann zeigt der Gewinn, was wirklich übrig bleibt."),
        ("Versand nicht verschenken", "Auf den Versand zahlst du 10,5 % Gebühren. Setze den Versandpreis so, dass er Porto, Verpackung und die Gebühren darauf deckt."),
        ("Einstellgebühr im Blick behalten", "Angebote mit vielen Stück erneuern sich nach jedem Verkauf für 0,20 $. Bei sehr günstigen Artikeln lohnt es sich, diesen Betrag in die Fixgebühr aufzunehmen."),
    ],
    faq=[
        ("Wie hoch sind die Etsy Gebühren 2026 in Deutschland?", "Für Shops mit Bankkonto in Deutschland fallen pro Verkauf 6,5 % Transaktionsgebühr und 4 % plus 0,30 € für die Zahlungsabwicklung an, zusammen 10,5 % plus 0,30 €. Beide Gebühren gelten für Artikelpreis plus Versand. Dazu kommen 0,20 $ Einstellgebühr pro Angebot."),
        ("Berechnet Etsy Gebühren auf die Versandkosten?", "Ja. Die Transaktionsgebühr gilt für den angezeigten Preis plus Versand und Geschenkverpackung, die Zahlungsgebühr für den Gesamtbetrag. Trage im Etsy Gebühren Rechner deshalb den Betrag ein, den der Käufer insgesamt zahlt."),
        ("Was ist die Einstellgebühr bei Etsy?", "Jedes Angebot kostet 0,20 US-Dollar und läuft vier Monate. Bei Angeboten mit mehreren Stück erneuert Etsy das Angebot nach jedem Verkauf für weitere 0,20 $. Der Rechner enthält sie nicht, du kannst sie im Feld Fixgebühr ergänzen."),
        ("Was gilt für Kleinunternehmer auf Etsy?", "Als Kleinunternehmer weist du keine MwSt. aus, kannst aber die MwSt. auf Etsy-Gebühren nicht als Vorsteuer abziehen. Wähle im Rechner <strong>Ohne MwSt.</strong>, dann werden 19 % MwSt. auf die Gebühren als Kosten abgezogen."),
        ("Gibt es den Rechner auch als App?", "Ja. Margin Pro für Android ist kostenlos, rechnet offline und hat Vorlagen für Etsy, Amazon.de, eBay.de, Kaufland und viele weitere Marktplätze, dazu Steuern für über 60 Länder."),
    ],
    cfg=dict(fee=10.5, fixed=0.30, feeVat=19, shipping=0, currency="EUR", symbol="€", vatRate=19, vatMode="included",
             note="6,5 % Transaktion + 4 % + 0,30 € Zahlung. Einstellgebühr 0,20 $ pro Angebot nicht enthalten."),
    fmt=dict(pre="", post=" €", dec=",", grp=".", pct=" %"),
)
