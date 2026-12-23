PAGE = dict(
    id="fr_etsy", order=30, lang="fr", hreflang="fr-FR", og_locale="fr_FR", play_hl="fr",
    slug="calculateur-frais-etsy", market="Etsy", cluster="etsy",
    switch_label="France · Etsy (EUR)", switch_short="FR",
    link_label="Calculateur de frais Etsy (France)", link_note="11,64 % + 0,30 € par commande",
    title="Calculateur frais Etsy 2026 : bénéfice net en France",
    description="Calcul des frais Etsy pour une boutique en France : transaction, paiement, frais réglementaires, TVA et livraison déduits pour voir votre bénéfice par vente.",
    og_title="Calculateur de frais Etsy France : combien vous reste-t-il ?",
    crumb="Calculateur de frais Etsy",
    webapp_name="Calculateur de frais Etsy (France)",
    webapp_desc="Calculateur en ligne pour les boutiques Etsy avec compte bancaire en France : frais de transaction, de paiement et réglementaires, TVA, livraison et coût des matières donnent bénéfice, taux de marque et taux de marge.",
    badge="Etsy · France · décembre 2026",
    h1="Calculateur de frais Etsy :", h1_accent="votre bénéfice par vente",
    lead="Ce calculateur de frais Etsy est réglé pour une boutique avec compte bancaire en France. Il déduit du montant payé, livraison comprise, les 6,5 % de frais de transaction, les 4 % + 0,30 € de traitement des paiements et les 1,14 % de frais réglementaires, puis la TVA et votre envoi.",
    pills=["11,64 % + 0,30 € préréglés", "Frais calculés livraison comprise", "Avec ou sans TVA"],
    hero_alt="Appli Margin Pro : calcul du bénéfice d'une boutique Etsy",
    calc_h2="Calcul des frais Etsy pour la France",
    calc_sub="Les frais et la TVA sont préréglés pour une boutique Etsy en France. Saisissez comme prix de vente ce que l'acheteur paie, article et livraison. En franchise en base de TVA, choisissez Sans TVA.",
    cta_text="Dans l'appli Margin Pro, Etsy est enregistré comme préréglage, avec plus de 25 autres marketplaces. Vous comparez en quelques secondes où un article rapporte le plus.",
    cta_btn="Télécharger l'appli gratuite",
    fees_h2="Quels frais Etsy paie une boutique en France ?",
    fees_intro="Sur chaque vente, Etsy prélève trois frais en pourcentage, tous calculés sur le prix de l'article plus la livraison facturée à l'acheteur : frais de transaction, frais de traitement des paiements et frais de fonctionnement réglementaires. S'y ajoutent 0,20 dollar US par annonce.",
    fee_rows=[
        ("Frais de transaction", "6,5 %", "Prix affiché + livraison + emballage cadeau"),
        ("Traitement des paiements", "4 % + 0,30 €", "Compte bancaire en France, sur le total payé, livraison et TVA comprises"),
        ("Frais de fonctionnement réglementaires", "1,14 %", "Boutiques en France, sur le prix de l'article + livraison"),
        ("Total dans le calculateur", "11,64 % + 0,30 €", "Par commande"),
        ("Frais de mise en vente", "0,20 $", "Par annonce pour 4 mois, renouvelés à chaque vente si plusieurs exemplaires"),
        ("TVA sur les frais Etsy", "20 %", "Seulement si vous ne pouvez pas la récupérer"),
    ],
    fees_source="Taux au 12/12/2026, issus des préréglages de l'appli Margin Pro et vérifiés sur le règlement des frais d'Etsy et l'aide Etsy. Seule la grille actuelle d'Etsy fait foi.",
    fees_body="""<h3>Les frais de fonctionnement réglementaires</h3>
          <p>Etsy facture aux boutiques situées en France des frais de fonctionnement réglementaires de 1,14 %. Etsy les a introduits parce que de nouvelles réglementations ont augmenté le coût de son activité dans plusieurs pays. Ils s'appliquent au prix de l'article plus la livraison, comme les frais de transaction. Le calculateur les inclut dans les 11,64 %.</p>
          <h3>Des frais aussi sur la livraison</h3>
          <p>Si vous vendez un collier 45 € et facturez 4,50 € de livraison, les frais portent sur 49,50 €. Saisissez donc toujours le montant total payé par l'acheteur, et votre coût réel d'expédition dans le champ Votre envoi.</p>
          <h3>Micro-entreprise et TVA sur les frais</h3>
          <p>Beaucoup de boutiques Etsy sont des micro-entreprises en franchise en base de TVA. Vous ne facturez pas de TVA, mais Etsy peut appliquer la TVA à ses frais, et vous ne la récupérez pas. Choisissez <strong>Sans TVA</strong> : le calculateur déduit alors 20 % de TVA sur les frais.</p>""",
    example_h2="Exemple : collier fait main à 45 € + 4,50 € de livraison",
    example=dict(cost=9, price=49.50, vatMode="included", shipping=4.30),
    example_intro="<p>Vous vendez un collier fait main 45 € et facturez 4,50 € de livraison. L'acheteur paie {customer} TTC, avec 20 % de TVA. Les apprêts et pierres vous coûtent 9 €, l'envoi vous revient à 4,30 €. Voici le calcul :</p>",
    example_after="""<h3>Ce que montre l'exemple</h3>
          <p>Sur {customer}, il vous reste {profit} de bénéfice, soit un taux de marque de {margin} sur le prix HT. Etsy prélève {fee} plus {fixed}. Votre temps de travail n'est pas compté : il est dans ce bénéfice.</p>
          <p>Les 0,20 $ de frais de mise en vente ne sont pas inclus. Sur un bijou à ce prix, ils ne changent le résultat que de quelques centimes.</p>
          <p>En cas de remise, les frais Etsy baissent avec le prix. Jusqu'à une remise d'environ {breakeven} sur l'article et la livraison, vous ne vendez pas à perte, hors temps de travail.</p>""",
    tips_h2="Pour garder plus sur chaque vente Etsy",
    tips=[
        ("Comptez votre temps", "Dans le champ Coût d'achat, ajoutez au prix des matières un montant pour vos heures de travail. Le bénéfice affiché devient alors ce qui vous reste vraiment."),
        ("Ne bradez pas la livraison", "Les 11,64 % s'appliquent aussi aux frais de port. Fixez la livraison pour couvrir l'affranchissement, l'emballage et les frais Etsy qui s'y ajoutent."),
        ("Surveillez les petits prix", "Sur un article à 8 €, les 0,30 € fixes et les 0,20 $ de mise en vente pèsent lourd. Proposez des lots ou des ensembles pour augmenter le panier."),
    ],
    faq=[
        ("Combien coûtent les frais Etsy en 2026 en France ?", "Pour une boutique avec compte bancaire en France, chaque vente coûte 6,5 % de frais de transaction, 4 % + 0,30 € de traitement des paiements et 1,14 % de frais de fonctionnement réglementaires, soit 11,64 % + 0,30 €. Ces frais portent sur l'article et la livraison. S'y ajoutent 0,20 $ par annonce."),
        ("Comment faire le calcul des frais Etsy ?", "Prenez le montant payé par l'acheteur, livraison comprise, et multipliez-le par 11,64 %, puis ajoutez 0,30 €. Le calculateur de frais Etsy ci-dessus le fait pour vous et déduit aussi la TVA, votre envoi et votre coût d'achat."),
        ("Que sont les frais de fonctionnement réglementaires ?", "Ce sont des frais qu'Etsy facture aux boutiques de certains pays, où de nouvelles réglementations ont augmenté le coût de son activité. En France, ils sont de <strong>1,14 %</strong> du prix de l'article plus la livraison."),
        ("Je suis micro-entrepreneur sans TVA, que choisir ?", "Choisissez <strong>Sans TVA</strong>. Vous ne reversez pas de TVA sur vos ventes, mais vous ne récupérez pas la TVA qu'Etsy peut ajouter à ses frais. Le calculateur la compte alors comme un coût."),
        ("Le calculateur existe-t-il en appli ?", "Oui. Margin Pro pour Android est gratuit, fonctionne hors ligne et propose des préréglages pour Etsy, Amazon, eBay, Cdiscount et plus de 25 marketplaces, avec un tableau des remises et l'historique de vos calculs."),
    ],
    cfg=dict(fee=11.64, fixed=0.30, feeVat=20, shipping=0, currency="EUR", symbol="€", vatRate=20, vatMode="included",
             note="6,5 % transaction + 4 % + 0,30 € paiement + 1,14 % frais réglementaires. 0,20 $ par annonce non inclus."),
    fmt=dict(pre="", post=" €", dec=",", grp=" ", pct=" %"),
)
