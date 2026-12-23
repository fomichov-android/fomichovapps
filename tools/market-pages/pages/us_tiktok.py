PAGE = dict(
    id="us_tiktok", order=5, lang="en", hreflang="en-US", og_locale="en_US", play_hl="en",
    slug="tiktok-shop-fee-calculator", market="TikTok Shop", cluster="tiktok", date_iso="2026-12-23",
    switch_label="United States · TikTok Shop", switch_short="US",
    link_label="TikTok Shop fee calculator (US)", link_note="6% referral fee",
    title="TikTok Shop Fee Calculator 2026: Profit & Margin (US)",
    description="Free TikTok Shop fee calculator for US sellers: takes off the 6% referral fee, your shipping and product cost, then shows profit, margin and markup per order.",
    og_title="TikTok Shop Fee Calculator (US): what you keep per order",
    crumb="TikTok Shop fee calculator",
    webapp_name="TikTok Shop Fee Calculator (US)",
    webapp_desc="Online calculator for TikTok Shop sellers in the US: referral fee, shipping and product cost give profit, margin, markup and the largest discount before a loss.",
    badge="TikTok Shop US · updated December 2026",
    h1="TikTok Shop fee calculator:", h1_accent="profit per order",
    lead="This TikTok Shop fee calculator shows what each order leaves you after the platform's cut. Enter your product cost and price, and it takes off the 6% referral fee and your shipping, then shows profit and margin.",
    pills=["6% referral fee preset", "Room for creator commission", "Free, no sign-up"],
    hero_alt="Margin Pro app: margin calculator for TikTok Shop sellers",
    calc_h2="TikTok Shop fee calculator",
    calc_sub="The 6% referral fee for most TikTok Shop US categories is already filled in. Enter any two values, for example product cost and price, or product cost and the margin you want.",
    cta_text="The Margin Pro app keeps TikTok Shop as a preset, together with 25+ other marketplaces and a history of your calculations.",
    cta_btn="Get the free app",
    fees_h2="What fees does TikTok Shop charge US sellers?",
    fees_intro="TikTok Shop US charges a referral fee of 6% per order in most categories. TikTok says this fee covers all its shop fees except shipping and tax, so there is no separate payment processing or per-order fee.",
    fee_rows=[
        ("Referral fee", "6%", "Most categories"),
        ("Pre-owned and some jewelry", "5%", "Pre-owned categories and a few jewelry categories such as gold and diamond"),
        ("Per-order or processing fee", "none", "Included in the referral fee"),
        ("Affiliate creator commission", "you set it", "Only on sales through creators; add it to the fee field"),
        ("Refund administration fee", "on refunds", "Charged when an order is refunded or returned"),
    ],
    fees_source="Rates as of December 12, 2026, from the Margin Pro app presets and TikTok Shop Academy articles on US referral fees (seller-us.tiktok.com). TikTok Shop's current fee pages in Seller Center are what count.",
    fees_body="""<h3>What the 6% is charged on</h3>
          <p>TikTok calculates the referral fee on what the customer pays, plus any platform-funded discount, minus tax. Shipping the customer pays is included. Discounts you fund yourself lower the fee, while TikTok's own discounts do not. If the customer pays shipping, enter price plus shipping as the price and your label cost in Shipping.</p>
          <h3>Sales tax</h3>
          <p>TikTok Shop collects and remits sales tax on your orders, and the referral fee is calculated without it. Sellers registered in Texas or West Virginia are charged sales tax on the referral fee itself, which adds a little to the cost.</p>
          <h3>Creator commission</h3>
          <p>Sales through affiliate creators also pay the commission rate you set for them. To see profit on an affiliate order, add that rate to the fee field, for example 6% + 15% = 21%.</p>""",
    example_h2="Example: a $19.99 product on TikTok Shop",
    example=dict(cost=4.5, price=19.99, vatMode="none", shipping=4.2),
    example_intro="<p>You buy a phone stand for $4.50 and sell it for $19.99 with free shipping. Shipping costs you $4.20. The sale comes straight from your shop, with no creator commission. Here is the math:</p>",
    example_after="""<h3>What the example shows</h3>
          <p>From $19.99 you keep {profit}, a margin of {margin}. TikTok's referral fee is only {fee}, so shipping is the bigger cost here.</p>
          <p>If a creator sells it at a 15% commission, about $3.00 more comes off and the profit drops to roughly $7.10. Set the fee field to 21% to check.</p>
          <p>Flash deals cut the price, and the fee falls with it. You can discount up to about {breakeven} before this phone stand stops making money.</p>""",
    tips_h2="How to keep more of every TikTok Shop sale",
    tips=[
        ("Price for creator orders", "Many TikTok Shop sales come through affiliate creators. Make sure the price still leaves a profit with the referral fee and your commission rate together."),
        ("Keep shipping in view", "On low-priced items a few dollars of shipping costs more than the 6% fee. Put the real label cost in Shipping before you set the price."),
        ("Plan deals from break-even", "Use the break-even discount as the deepest flash deal or coupon you can run without losing money on each order."),
    ],
    faq=[
        ("How much are TikTok Shop fees in 2026?", "In the US, TikTok Shop charges a 6% referral fee per order in most categories and 5% in pre-owned and some jewelry categories. There is no separate per-order or payment processing fee. Creator commissions, shipping and refund administration fees come on top when they apply."),
        ("Does TikTok Shop charge a fixed fee per order?", "Not in the US. TikTok says the referral fee covers all its shop fees except shipping and tax, so the preset has no fixed fee."),
        ("How do I calculate my TikTok Shop profit?", "Profit = price − referral fee − creator commission − shipping − product cost. The calculator above does it and shows each deduction, plus margin and markup."),
        ("How do I add landed cost for TikTok Shop?", "Landed cost is what one unit costs you by the time it reaches your stock: unit price + freight + import duty + other import charges, divided per unit. For example, $3.20 + $0.70 freight + $0.60 duty = $4.50. Enter that total as the cost, and keep delivery to the customer in Shipping."),
        ("Is the referral fee charged on shipping?", "Yes. The fee base includes the shipping fee the customer pays. Tax is excluded, and discounts you fund yourself reduce the base."),
        ("Is there a TikTok Shop fee calculator app?", "Yes. Margin Pro for Android is free, works offline and has presets for TikTok Shop, Amazon.com, eBay, Etsy, Walmart and many other marketplaces, plus a discount table and a calculation history."),
    ],
    cfg=dict(fee=6, fixed=0, feeVat=0, shipping=0, currency="USD", symbol="$", vatRate=0, vatMode="none", hideVat=True,
             note="5% for pre-owned and some jewelry. Add creator commission to the fee for affiliate orders."),
    fmt=dict(pre="$", post="", dec=".", grp=",", pct="%"),
)
