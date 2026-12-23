PAGE = dict(
    id="us_ebay", order=2, lang="en", hreflang="en-US", og_locale="en_US", play_hl="en",
    slug="ebay-fee-calculator", market="eBay.com", cluster="ebay",
    switch_label="United States · eBay.com", switch_short="US",
    link_label="eBay fee calculator (US)", link_note="13.6% + $0.40 per order",
    title="eBay Fee Calculator 2026: Profit After eBay Fees (eBay.com US)",
    description="Free eBay fee calculator for eBay.com: takes off the 13.6% final value fee, the $0.40 per-order fee and your shipping label, then shows profit and margin.",
    og_title="eBay Fee Calculator (US): what you keep after eBay.com fees",
    crumb="eBay fee calculator",
    webapp_name="eBay.com Fee Calculator",
    webapp_desc="Online calculator for eBay.com sellers: final value fee, per-order fee, shipping label and item cost give profit, margin, markup and the largest discount before a loss.",
    badge="eBay.com · updated December 2026",
    h1="eBay fee calculator:", h1_accent="profit after fees",
    lead="Use this eBay fee calculator before you list. Enter what the item cost you and what the buyer pays, and it takes off the final value fee, the per-order fee and your shipping label, then shows your profit and margin.",
    pills=["13.6% + $0.40 preset", "Shipping label included", "Free, no sign-up"],
    hero_alt="Margin Pro app: margin calculator for eBay.com sellers",
    calc_h2="eBay fee calculator",
    calc_sub="The final value fee and per-order fee for eBay.com are already filled in. Enter any two values, for example item cost and price, or item cost and the margin you want.",
    cta_text="The Margin Pro app keeps eBay.com as a preset, together with 25+ other marketplaces and a history of your calculations.",
    cta_btn="Get the free app",
    fees_h2="What fees does eBay.com charge?",
    fees_intro="In most categories eBay charges a final value fee of 13.6% of the total amount of the sale, plus a per-order fee of $0.40. The total amount includes the item price, shipping and handling the buyer pays, and sales tax.",
    fee_rows=[
        ("Final value fee", "13.6%", "Most categories, on the total amount of the sale up to $7,500 per item"),
        ("Above $7,500", "2.35%", "On the part of the sale over $7,500"),
        ("Per-order fee", "$0.40", "$0.30 if the order total is $10.00 or less"),
        ("Insertion fee", "$0.35", "Only after your 250 free listings a month (more with an eBay Store)"),
        ("Below Standard sellers", "+6%", "Added to final value fees while the account is rated Below Standard"),
    ],
    fees_source="Rates as of December 12, 2026, from the Margin Pro app presets and eBay's Selling fees help page (ebay.com/help, Selling fees). eBay's current fee page is what counts.",
    fees_body="""<h3>The fee includes shipping and sales tax</h3>
          <p>eBay takes its 13.6% from everything the buyer pays: item, shipping, handling and sales tax. eBay collects and remits the sales tax itself, so the tax is not your money, but the fee is still charged on it. This calculator applies the rate to the price you set, without tax, so in a state with sales tax your real fee runs slightly higher. At 8% sales tax that is about 1% of the price.</p>
          <h3>Free shipping or calculated shipping</h3>
          <p>If you offer free shipping, enter your item price and put the label cost in Shipping. If the buyer pays for shipping, enter item price plus the shipping charge as the price, because eBay charges its fee on both, and put your label cost in Shipping.</p>
          <h3>The $0.30 per-order fee</h3>
          <p>For orders of $10.00 or less, eBay charges $0.30 instead of $0.40. The preset uses $0.40. For a cheap item, change the Fixed fee field to 0.30.</p>""",
    example_h2="Example: a $54.99 item on eBay.com",
    example=dict(cost=18, price=54.99, vatMode="none", shipping=8.5),
    example_intro="<p>You buy a used camera lens for $18.00 and sell it for $54.99 with free shipping. The shipping label costs you $8.50. Here is what eBay leaves you, before sales tax is added to the fee base:</p>",
    example_after="""<h3>What the example shows</h3>
          <p>From $54.99 you keep {profit}, a margin of {margin}. eBay takes {fee} plus the {fixed} per-order fee, and the label costs you {ship}.</p>
          <p>If the buyer lives in a state with sales tax, eBay charges its 13.6% on the tax too, so the fee in real life is a little higher than in this table.</p>
          <p>Discounts and offers lower the fee along with the price. You can accept an offer up to about {breakeven} below the price before this lens stops making money.</p>""",
    tips_h2="How to keep more of every eBay sale",
    tips=[
        ("Weigh before you list", "Shipping is often the second biggest cost after the item. Weigh and measure the package, put the real label cost in Shipping, and price from there."),
        ("Set a floor for Best Offer", "Use the break-even discount as your lowest acceptable offer. Anything below it means you pay to sell."),
        ("Watch the small orders", "On a $9 item the $0.30 per-order fee and a $5 label leave little room. Bundle low-priced items or list them as a lot."),
    ],
    faq=[
        ("How much are eBay fees in 2026?", "For most categories on eBay.com, the final value fee is 13.6% of the total amount of the sale up to $7,500, plus $0.40 per order, or $0.30 if the order total is $10.00 or less. You get 250 free listings a month; after that, insertion fees apply."),
        ("Does eBay charge fees on shipping and sales tax?", "Yes. The total amount of the sale includes the item price, shipping and handling the buyer pays, and sales tax. That is why the real fee can be slightly higher than this calculator shows when the buyer pays sales tax."),
        ("How do I calculate my eBay profit?", "Profit = sale price − final value fee − per-order fee − shipping label − item cost. The calculator above does it and shows each deduction, plus margin and markup."),
        ("Do I pay sales tax on my eBay sales?", "eBay collects sales tax from the buyer and sends it to the state, so you don't add it to your price. Your income tax is a separate matter that this calculator does not cover."),
        ("Is there an eBay fee calculator app?", "Yes. Margin Pro for Android is free, works offline and has presets for eBay, Amazon.com, Etsy, Walmart and many other marketplaces, plus a discount table and a calculation history."),
    ],
    cfg=dict(fee=13.6, fixed=0.4, feeVat=0, shipping=0, currency="USD", symbol="$", vatRate=0, vatMode="none", hideVat=True,
             note="Per-order fee is $0.30 for orders of $10 or less. Fee is also charged on sales tax."),
    fmt=dict(pre="$", post="", dec=".", grp=",", pct="%"),
)
