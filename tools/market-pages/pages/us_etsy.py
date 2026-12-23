PAGE = dict(
    id="us_etsy", order=3, lang="en", hreflang="en-US", og_locale="en_US", play_hl="en",
    slug="etsy-fee-calculator", market="Etsy", cluster="etsy",
    switch_label="United States · Etsy (USD)", switch_short="US",
    link_label="Etsy fee calculator (US)", link_note="6.5% + 3% + $0.25",
    title="Etsy Fee Calculator 2026: Profit After Etsy Fees (US, USD)",
    description="Free Etsy fee calculator for US shops: takes off the 6.5% transaction fee, 3% + $0.25 payment processing and shipping, then shows your profit and margin.",
    og_title="Etsy Fee Calculator (US): what your shop keeps after fees",
    crumb="Etsy fee calculator",
    webapp_name="Etsy Fee Calculator (USD)",
    webapp_desc="Online calculator for US Etsy sellers: transaction fee, payment processing, shipping and materials cost give profit, margin, markup and the largest discount before a loss.",
    badge="Etsy US · updated December 2026",
    h1="Etsy fee calculator:", h1_accent="what your shop keeps",
    lead="This Etsy fee calculator shows what a sale really leaves you. Enter your materials cost and your price, and it takes off the transaction fee, payment processing and your shipping, then shows profit and margin.",
    pills=["6.5% + 3% + $0.25 preset", "Shipping and materials", "Free, no sign-up"],
    hero_alt="Margin Pro app: margin calculator for Etsy sellers in the US",
    calc_h2="Etsy fee calculator",
    calc_sub="Etsy's transaction and payment processing fees for a US shop are already filled in. Enter any two values, for example cost and price, or cost and the margin you want.",
    cta_text="The Margin Pro app keeps Etsy as a preset, together with 25+ other marketplaces and a history of your calculations.",
    cta_btn="Get the free app",
    fees_h2="What fees does Etsy charge US sellers?",
    fees_intro="Each sale on Etsy costs a 6.5% transaction fee and, for a US shop, a payment processing fee of 3% + $0.25. Together that is 9.5% + $0.25 per order, which is the preset here. Every listing also costs $0.20.",
    fee_rows=[
        ("Transaction fee", "6.5%", "On the item price plus the shipping and gift wrap you charge"),
        ("Payment processing", "3% + $0.25", "US shops, on the total sale price including shipping and sales tax"),
        ("Listing fee", "$0.20", "Per listing; charged again when an auto-renewed listing sells"),
        ("Offsite Ads", "15% or 12%", "Only on orders from an Offsite Ad; 12% once a shop has made $10,000 in 365 days; max $100 per order"),
    ],
    fees_source="Rates as of December 12, 2026, from the Margin Pro app presets and Etsy's Help Center articles on fee basics, payment processing fees and Offsite Ads (help.etsy.com). Etsy's current fee pages are what count.",
    fees_body="""<h3>Fees on shipping, too</h3>
          <p>Etsy charges both the transaction fee and payment processing on the shipping you charge. If the buyer pays for shipping, enter item price plus shipping as the price, and put your label cost in Shipping. With free shipping, enter the item price and the label cost.</p>
          <h3>Sales tax</h3>
          <p>Etsy collects and remits sales tax on US orders, so you don't add it to your price. Payment processing is charged on the total including sales tax, so in a taxed state that 3% costs you a few cents more than this calculator shows.</p>
          <h3>Listing fee and Offsite Ads</h3>
          <p>The $0.20 listing fee is not in the preset because it is paid per listing, not per order. For an item that sells once per listing, add 0.20 to Fixed fee. If a sale comes from an Offsite Ad, raise the fee by 15 points (or 12 if your shop is above the $10,000 threshold) to see that order's profit. Shops that have always made less than $10,000 in any 365-day period can opt out of Offsite Ads.</p>""",
    example_h2="Example: a $32 handmade necklace on Etsy",
    example=dict(cost=9, price=32, vatMode="none", shipping=4.75),
    example_intro="<p>Materials and packaging for a necklace cost you $9.00. You sell it for $32.00 with free shipping, and the label costs you $4.75. Here is the math for a regular sale, not from an Offsite Ad:</p>",
    example_after="""<h3>What the example shows</h3>
          <p>From $32.00 you keep {profit}, a margin of {margin}. Etsy's fees come to {fee} plus {fixed} per order, and the $0.20 listing fee takes a little more.</p>
          <p>If this order came from an Offsite Ad, Etsy would add 15% of the order, $4.80, and the profit would drop by that much. Price your best sellers with that in mind.</p>
          <p>In a sale or with a coupon, the percentage fees shrink with the price. You can discount up to about {breakeven} before this necklace stops making money, but count your time too.</p>""",
    tips_h2="How to keep more of every Etsy sale",
    tips=[
        ("Count materials and packaging", "Boxes, tissue, cards and tape add up. Put them in the cost with your materials so the margin you see is the margin you get."),
        ("Plan for Offsite Ads", "Once a shop makes $10,000 in a 365-day period, Offsite Ads are mandatory. Check that your prices still leave a profit with 12% more taken from an order."),
        ("Price from a target margin", "Enter your cost and the margin you want, and the calculator gives the price that covers Etsy's fees and shipping and still leaves that margin."),
    ],
    faq=[
        ("How much are Etsy fees in 2026?", "For a US shop, Etsy charges a 6.5% transaction fee and a 3% + $0.25 payment processing fee on each order, plus $0.20 per listing. If a sale comes from an Offsite Ad, there is a 15% fee, or 12% for shops that have made $10,000 in a 365-day period, capped at $100 per order."),
        ("Does Etsy charge fees on shipping?", "Yes. The transaction fee covers the item price plus any shipping and gift wrap you charge, and payment processing is taken from the total sale price including shipping and sales tax."),
        ("How do I calculate my Etsy profit?", "Profit = sale price − transaction fee − payment processing − shipping label − materials. Then subtract the $0.20 listing fee. The calculator above shows each deduction, plus margin and markup."),
        ("Can I turn off Etsy Offsite Ads?", "Only if your shop has always made less than $10,000 in any 365-day period. Above that, Offsite Ads are required for the life of the shop at a 12% fee on attributed orders."),
        ("Is there an Etsy fee calculator app?", "Yes. Margin Pro for Android is free, works offline and has presets for Etsy, eBay, Amazon.com and many other marketplaces, plus a discount table and a calculation history."),
    ],
    cfg=dict(fee=9.5, fixed=0.25, feeVat=0, shipping=0, currency="USD", symbol="$", vatRate=0, vatMode="none", hideVat=True,
             note="6.5% transaction + 3% + $0.25 processing. Listing fee $0.20 is not included."),
    fmt=dict(pre="$", post="", dec=".", grp=",", pct="%"),
)
