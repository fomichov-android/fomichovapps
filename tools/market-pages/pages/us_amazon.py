PAGE = dict(
    id="us_amazon", order=1, lang="en", hreflang="en-US", og_locale="en_US", play_hl="en",
    slug="amazon-fee-calculator", market="Amazon.com", cluster="amazon",
    switch_label="United States · Amazon.com", switch_short="US",
    link_label="Amazon fee calculator (US)", link_note="15% referral fee",
    title="Amazon Fee Calculator 2026: Profit & Margin (Amazon.com US)",
    description="Free Amazon fee calculator for Amazon.com sellers: take off the referral fee, FBA or shipping and product cost, then see profit, margin and markup per sale.",
    og_title="Amazon Fee Calculator (US): what you keep after Amazon.com fees",
    crumb="Amazon fee calculator",
    webapp_name="Amazon.com Fee Calculator",
    webapp_desc="Online calculator for Amazon.com sellers: referral fee, FBA or shipping cost and product cost give profit, margin, markup and the largest discount before a loss.",
    badge="Amazon.com · updated December 2026",
    h1="Amazon fee calculator:", h1_accent="profit per sale",
    lead="This Amazon fee calculator shows what you really keep on Amazon.com. Enter your product cost and selling price, and it takes off the referral fee and your shipping or FBA fee, then shows profit, margin and markup per order.",
    pills=["15% referral fee preset", "FBA fee in one field", "Free, no sign-up"],
    hero_alt="Margin Pro app: margin calculator for Amazon.com sellers",
    calc_h2="Amazon seller fees calculator",
    calc_sub="The referral fee for Amazon.com is already filled in. Enter any two values, for example product cost and price, or product cost and the margin you want.",
    cta_text="The Margin Pro app keeps Amazon.com as a preset, together with 25+ other marketplaces and a history of your calculations.",
    cta_btn="Get the free app",
    fees_h2="What fees does Amazon.com charge sellers?",
    fees_intro="For most categories Amazon charges a 15% referral fee on the total price of each item sold, with a $0.30 minimum. On top of that you pay for your selling plan, and for Fulfillment by Amazon if you use it.",
    fee_rows=[
        ("Referral fee", "15%", "Most categories, $0.30 minimum per item; the greater of the two applies"),
        ("Other categories", "varies", "Some categories have a different rate or tiered rates; check Amazon's category list"),
        ("Professional plan", "$39.99 / month", "No per-item plan fee; usually cheaper once you sell more than about 40 items a month"),
        ("Individual plan", "$0.99 / item", "Charged on every item sold, in addition to the referral fee"),
        ("Closing fee (media)", "$1.80 / item", "Books, DVD, music, software and video, on top of the referral fee"),
        ("Fulfillment by Amazon (FBA)", "per unit", "Based on size and weight, plus monthly storage; put the per-unit fee in Shipping"),
    ],
    fees_source="Rates as of December 12, 2026, from the Margin Pro app presets and Amazon's Sell on Amazon pricing page (sell.amazon.com/pricing). Amazon's current fee schedule in Seller Central is what counts.",
    fees_body="""<h3>No sales tax in your price</h3>
          <p>Amazon collects and remits sales tax on your orders, so the tax never reaches your margin. That is why this calculator has no tax line: the price you set is the price you earn on, and the 15% is taken from it.</p>
          <h3>Where to put FBA and plan fees</h3>
          <p>Put the FBA fulfillment fee for your size tier in the Shipping field, or your own label cost if you ship orders yourself. On the Individual plan, add $0.99 in the Fixed fee field. The $39.99 Professional plan fee is monthly, so divide it by the units you sell in a month if you want it in each sale.</p>
          <h3>What the calculator leaves out</h3>
          <p>FBA storage, advertising (Sponsored Products), returns and optional services are not in the preset. Spread them over your monthly units and add them to Fixed fee to see a full picture.</p>""",
    example_h2="Example: a $24.99 product on Amazon.com",
    example=dict(cost=6, price=24.99, vatMode="none", shipping=4.5),
    example_intro="<p>You buy a kitchen gadget for $6.00 and list it at $24.99 with free shipping. You ship it yourself, and the label costs you $4.50. You are on the Professional plan, so there is no per-item plan fee. Here is the math:</p>",
    example_after="""<h3>What the example shows</h3>
          <p>From $24.99 you keep {profit}, a margin of {margin}. Amazon's referral fee is {fee}, and shipping costs you even more than that.</p>
          <p>If you switch to FBA, replace the $4.50 label with the FBA fee for this item's size tier. Run both versions to see which leaves more profit, and remember that monthly storage comes on top of FBA.</p>
          <p>In a sale the referral fee stays at 15% of the new price. You can discount up to about {breakeven} before this item stops making money.</p>""",
    tips_h2="How to keep more of every Amazon sale",
    tips=[
        ("Check low-priced items twice", "Under $10 the $0.30 minimum and a fixed shipping or FBA fee eat most of the margin. Test a bundle or a multipack before you list a cheap item on its own."),
        ("Compare FBA with shipping yourself", "Run the same product twice, once with your label cost and once with the FBA fee in Shipping. The difference tells you whether FBA pays for itself on this item."),
        ("Start from a target margin", "Enter your product cost and the margin you want, and the calculator gives the price that delivers that margin after the referral fee."),
    ],
    faq=[
        ("How much are Amazon seller fees in 2026?", "Most categories on Amazon.com pay a 15% referral fee, with a $0.30 minimum per item. Some categories use a different or tiered rate. You also pay $39.99 a month on the Professional plan or $0.99 per item on the Individual plan, a $1.80 closing fee on media items, and FBA fees per unit if Amazon ships for you."),
        ("Does sales tax affect my Amazon profit?", "No. Amazon collects sales tax from the buyer and remits it to the state, so it is not part of your price. That is why this calculator has no tax setting for Amazon.com."),
        ("How do I calculate my profit on Amazon?", "Profit = selling price − referral fee − shipping or FBA fee − product cost. The calculator above does it for you and shows each deduction, plus margin and markup."),
        ("Is the Professional plan worth it?", "At $0.99 per item, the Individual plan costs the same as $39.99 a month once you sell about 40 items. If you sell more than that, Professional is cheaper."),
        ("Is there an Amazon fee calculator app?", "Yes. Margin Pro for Android is free, works offline and has presets for Amazon.com, eBay, Etsy, Walmart and many other marketplaces, plus a discount table and a calculation history."),
    ],
    cfg=dict(fee=15, fixed=0, feeVat=0, shipping=0, currency="USD", symbol="$", vatRate=0, vatMode="none", hideVat=True,
             note="Minimum referral fee $0.30. FBA fee goes in Shipping; Individual plan $0.99 goes in Fixed fee."),
    fmt=dict(pre="$", post="", dec=".", grp=",", pct="%"),
)
