PAGE = dict(
    id="fr_ebay", order=31, lang="fr", hreflang="fr-FR", og_locale="fr_FR", play_hl="fr",
    slug="calculateur-frais-ebay", market="eBay.fr", cluster="ebay",
    switch_label="France · eBay.fr", switch_short="FR",
    link_label="Calculateur de frais eBay.fr", link_note="9,35 % + 0,35 € par commande",
    title="Calcul frais eBay 2026 : commission et bénéfice (eBay.fr)",
    description="Calcul des frais eBay pour vendeurs professionnels sur eBay.fr : commission, frais réglementaires, TVA et livraison déduits pour voir votre bénéfice net.",
    og_title="Calculateur de frais eBay.fr : combien vous reste-t-il ?",
    crumb="Calculateur de frais eBay",
    webapp_name="Calculateur de frais eBay.fr",
    webapp_desc="Calculateur en ligne pour vendeurs professionnels sur eBay.fr : commission sur le prix final, frais réglementaires, frais fixes par commande, TVA, livraison et coût d'achat donnent bénéfice, taux de marque et taux de marge.",
    badge="eBay.fr · décembre 2026",
    h1="Calcul des frais eBay :", h1_accent="votre bénéfice par vente",
    lead="Ce calculateur de frais eBay vous montre ce qui reste d'une vente sur eBay.fr. Il déduit du montant total payé par l'acheteur, livraison comprise, la commission de 9 %, les frais réglementaires de 0,35 % et 0,35 € par commande, puis la TVA et votre coût d'envoi.",
    pills=["9,35 % + 0,35 € préréglés", "Frais sur le total avec livraison", "Gratuit, sans inscription"],
    hero_alt="Appli Margin Pro : calcul du bénéfice sur eBay.fr",
    calc_h2="Calculateur de frais eBay pour eBay.fr",
    calc_sub="Commission, frais fixes et TVA sont préréglés pour un vendeur professionnel sur eBay.fr. Saisissez comme prix de vente le total payé par l'acheteur, article et livraison, et votre coût d'expédition réel dans le champ Votre envoi.",
    cta_text="Dans l'appli Margin Pro, eBay.fr est enregistré comme préréglage, avec plus de 25 autres marketplaces, un tableau des remises et l'historique de vos calculs.",
    cta_btn="Télécharger l'appli gratuite",
    fees_h2="Quels frais eBay paie un vendeur professionnel ?",
    fees_intro="Un particulier établi dans l'Espace économique européen ne paie pas de commission sur eBay.fr. Ce calculateur s'adresse aux vendeurs professionnels : ils paient une commission sur le prix final, des frais de fonctionnement réglementaires et un montant fixe par commande, calculés sur le total payé par l'acheteur.",
    fee_rows=[
        ("Commission sur le prix final", "9 %", "Catégories restantes, sur le total payé, livraison et TVA comprises"),
        ("Frais de fonctionnement réglementaires", "0,35 %", "Sur le même montant total"),
        ("Frais fixes par commande", "0,35 €", "Sans seuil de prix"),
        ("Autres catégories", "selon catégorie", "Par exemple appareils électroniques 5 %, accessoires 7,5 %, mode 12 %. Voir la grille d'eBay"),
        ("Frais d'insertion", "0,30 €", "Par annonce à prix fixe, sans boutique"),
        ("Boutique Basique", "19,50 € / mois", "Facultative, tous les frais sont hors TVA"),
    ],
    fees_source="Taux au 12/12/2026, issus des préréglages de l'appli Margin Pro et vérifiés sur la page d'aide eBay « Frais pour les vendeurs professionnels ». Seule la grille actuelle d'eBay.fr fait foi.",
    fees_body="""<h3>Une commission sur le montant total</h3>
          <p>eBay calcule la commission sur le montant total de la vente : prix de l'article, livraison choisie par l'acheteur, TVA et autres taxes. Si vous facturez 5,50 € de port, vous payez aussi 9,35 % sur ces 5,50 €. Le calculateur additionne la commission de 9 % et les frais réglementaires de 0,35 %.</p>
          <h3>La TVA sur les frais eBay</h3>
          <p>eBay affiche ses frais hors TVA. Si vous êtes assujetti, vous récupérez cette TVA. En micro-entreprise avec franchise en base de TVA, vous ne la récupérez pas : choisissez <strong>Sans TVA</strong>, et le calculateur ajoute 20 % de TVA sur les frais comme un coût.</p>
          <h3>Ce que le calculateur ne compte pas</h3>
          <p>L'abonnement Boutique, les frais d'insertion et les options d'annonce ne sont pas liés à une commande. Répartissez-les sur vos ventes du mois et ajoutez le résultat dans le champ Frais fixes. Sous le niveau de service minimum, eBay ajoute 6 points de commission le mois suivant.</p>""",
    example_h2="Exemple : lampe de bureau à 42,90 € + 5,50 € de livraison",
    example=dict(cost=17, price=48.40, vatMode="included", shipping=5.10),
    example_intro="<p>Vous vendez une lampe de bureau (catégorie Maison, 9 %) à 42,90 € et facturez 5,50 € de livraison. L'acheteur paie {customer} TTC, avec 20 % de TVA. Vous l'avez achetée 17 € HT, et l'envoi vous coûte 5,10 €. Voici le calcul :</p>",
    example_after="""<h3>Ce que montre l'exemple</h3>
          <p>Sur {customer}, il vous reste {profit} de bénéfice, soit un taux de marque de {margin} sur le prix HT. eBay prélève {fee} plus {fixed} par commande, dont une partie sur la seule livraison.</p>
          <p>Sans TVA, en franchise en base, le résultat change : vous ne reversez pas 20 % à l'État, mais vous payez la TVA sur les frais eBay. Passez sur <strong>Sans TVA</strong> pour comparer.</p>
          <p>En cas de remise, la commission suit le nouveau prix. Jusqu'à une remise d'environ {breakeven} sur le total, vous ne vendez pas à perte.</p>""",
    tips_h2="Pour garder plus sur chaque vente eBay",
    tips=[
        ("Fixez bien les frais de port", "La commission porte aussi sur la livraison. Facturez un port qui couvre l'envoi réel et les 9,35 % prélevés dessus."),
        ("Saisissez le taux de votre catégorie", "Électronique 5 %, accessoires électroniques 7,5 %, mode 12 %. Remplacez les 9,35 % par le taux de votre catégorie plus 0,35 % de frais réglementaires."),
        ("Visez le statut Vendeur Top Fiabilité", "Les vendeurs Top Fiabilité peuvent obtenir 10 % de réduction sur la partie variable de la commission pour les annonces éligibles. Les 0,35 € fixes restent dus."),
    ],
    faq=[
        ("Combien coûtent les frais eBay en 2026 ?", "Un vendeur professionnel sur eBay.fr paie, dans la plupart des catégories, 9 % de commission sur le montant total plus 0,35 % de frais de fonctionnement réglementaires et 0,35 € par commande. Certaines catégories ont d'autres taux, par exemple 5 % pour les appareils électroniques et 12 % pour la mode. Tous les frais sont hors TVA."),
        ("Les particuliers paient-ils des frais sur eBay.fr ?", "Selon eBay, un particulier enregistré dans l'Espace économique européen ne paie ni commission sur le prix final ni frais réglementaires, quelle que soit la catégorie. Au-delà de 150 annonces par mois, chaque annonce coûte 0,35 €. Les véhicules ont leurs propres frais."),
        ("Comment faire le calcul des frais eBay ?", "Multipliez le total payé par l'acheteur, livraison et TVA comprises, par 9,35 %, puis ajoutez 0,35 €. Le calculateur ci-dessus le fait pour vous et déduit aussi la TVA, votre envoi et votre coût d'achat."),
        ("La commission eBay s'applique-t-elle aux frais de port ?", "Oui. eBay calcule la commission et les frais réglementaires sur le montant total payé par l'acheteur, livraison comprise. Saisissez donc ce total comme prix de vente."),
        ("Le calculateur existe-t-il en appli ?", "Oui. Margin Pro pour Android est gratuit, fonctionne hors ligne et propose des préréglages pour eBay.fr, Etsy, Cdiscount, Amazon et plus de 25 marketplaces, avec la TVA de plus de 60 pays."),
    ],
    cfg=dict(fee=9.35, fixed=0.35, feeVat=20, shipping=0, currency="EUR", symbol="€", vatRate=20, vatMode="included",
             note="9 % de commission + 0,35 % de frais réglementaires. Électronique 5 %, mode 12 %."),
    fmt=dict(pre="", post=" €", dec=",", grp=" ", pct=" %"),
)
