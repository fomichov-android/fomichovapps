PAGE = dict(
    id="gb_tiktok", order=23, lang="en", hreflang="en-GB", og_locale="en_GB", play_hl="en-GB", date_iso="2026-12-23",
    slug="tiktok-shop-uk-fee-calculator", market="TikTok Shop", cluster="tiktok",
    switch_label="United Kingdom · TikTok Shop", switch_short="UK",
    link_label="TikTok Shop fee calculator (UK)", link_note="9% commission, VAT included",
    title="TikTok Shop UK Fee Calculator 2026: Profit After 9% Fee",
    description="Free TikTok Shop UK fee calculator: takes off the 9% commission, creator commission, postage and product cost, then shows profit and margin per order in pounds.",
    og_title="TikTok Shop UK fee calculator: what you keep per order",
    crumb="TikTok Shop UK fee calculator",
    webapp_name="TikTok Shop UK fee calculator",
    webapp_desc="Online calculator for TikTok Shop sellers in the UK: 9% commission, VAT, postage and product cost give profit, margin, markup and the largest discount before a loss.",
    badge="TikTok Shop UK · updated December 2026",
    h1="TikTok Shop UK fee calculator:", h1_accent="profit per order in pounds",
    lead="This TikTok Shop UK fee calculator shows what each order leaves you. Enter your product cost and price, and it takes off the 9% commission and your postage, then shows your profit and margin.",
    pills=["9% commission preset", "Room for creator commission", "Free, no sign-up"],
    hero_alt="Margin Pro app: margin calculator for TikTok Shop sellers in the UK",
    calc_h2="TikTok Shop fee calculator UK",
    calc_sub="The 9% UK commission is already filled in. Enter any two values, for example product cost and price, or product cost and the margin you want.",
    cta_text="In the Margin Pro app you can save your own preset with your commission and postage, and every calculation stays in the history.",
    cta_btn="Get the free app",
    fees_h2="What fees does TikTok Shop charge UK sellers?",
    fees_intro="TikTok Shop UK charges a commission of 9% on completed orders, and that rate already includes VAT. Some product categories have a lower rate. Creator commission and postage come on top.",
    fee_rows=[
        ("Platform commission", "9%", "VAT included. Taken from the order settlement"),
        ("Lower-rate categories", "5%", "TikTok's own example uses 5% for a computer. Check your category in Seller Center"),
        ("Creator commission", "you set it", "Only on affiliate sales. Add it to the fee field"),
        ("Orders you post yourself", "reported £0.50", "UK seller guides report £0.50 per parcel including VAT. Not in the preset, so check Seller Center and add it to the fixed fee"),
        ("Returns", "refunded", "TikTok refunds the commission on returned items"),
    ],
    fees_source="Commission as of December 23, 2026, from TikTok Shop UK Seller University articles \"Platform Commission Fee\" and \"Introduction to Seller Fees\" (seller-uk.tiktok.com). TikTok Shop's current fee pages in Seller Center are what count.",
    fees_body="""<h3>What the 9% is charged on</h3>
          <p>TikTok takes the commission on your price after your own discounts, plus the postage the customer pays, plus any discount TikTok funds. If the customer pays postage, enter price plus postage as the price and your real postage cost in Shipping.</p>
          <h3>VAT on the commission</h3>
          <p>The 9% already has VAT in it, so nothing is added on top. If you're VAT-registered and reclaim that VAT, the commission really costs you 7.5%. Choose <strong>VAT included</strong> and change the fee to 7.5% to see it.</p>
          <h3>Creator commission</h3>
          <p>Affiliate sales also pay the commission rate you set for creators. To see profit on such an order, add that rate to the fee field, for example 9% + 15% = 24%.</p>""",
    example_h2="Example: a £14.99 product on TikTok Shop UK",
    example=dict(cost=3.50, price=14.99, vatMode="none", shipping=2.90),
    example_intro="<p>You buy a hair clip set for £3.50 and sell it for £14.99 with free delivery. Postage and packaging cost you £2.90. You're not VAT-registered, and the sale comes straight from your shop with no creator commission:</p>",
    example_after="""<h3>What the example shows</h3>
          <p>From £14.99 you keep {profit}, a margin of {margin}. TikTok's commission is {fee}, so postage costs you about twice as much as the platform.</p>
          <p>If a creator sells it at a 15% commission, about £2.25 more comes off and the profit drops to roughly £4.99. Set the fee field to 24% to check.</p>
          <p>You can discount up to about {breakeven} before this set stops making money.</p>""",
    tips_h2="How to keep more of every TikTok Shop sale",
    tips=[
        ("Price for creator orders", "Work out the price with the platform commission and your creator commission together. If that order still makes money, your direct sales will too."),
        ("Sell sets, not singles", "Postage is the same for one small item or three. A set spreads that cost and lifts the profit on each parcel."),
        ("Plan deals from break-even", "Use the break-even discount as the deepest flash deal or voucher you can fund without losing money."),
    ],
    faq=[
        ("How much are TikTok Shop fees in the UK in 2026?", "TikTok Shop UK charges a 9% commission on completed orders, with VAT already included. Some categories have a lower rate. Creator commission and postage come on top."),
        ("Does TikTok Shop UK add VAT to the 9% commission?", "No. TikTok says the rate already includes VAT. VAT-registered sellers who reclaim that VAT pay 7.5% in real terms."),
        ("Is commission charged on postage?", "Yes, when the customer pays for it. The commission base includes customer-paid shipping, so enter price plus postage as the price in the calculator."),
        ("Do I get the commission back on a return?", "Yes. TikTok says the full commission is refunded when the entire order is returned, and the part for the returned items when only some come back."),
        ("Is there an app for this?", "Yes. Margin Pro for Android is free and works offline. You can save your own fee presets, see profit at every discount and keep a history of your calculations."),
    ],
    strings=dict(
        app_intro="The free Android app has the same calculator plus presets for 25+ marketplaces, taxes for 60+ countries and a history of your calculations. Works offline.",
        app_features=[("🏷️", "Your own presets", "Save your TikTok Shop commission, creator rate and postage once and reuse them for every product."),
                      ("🔁", "Any 2 of 5 values", "Enter cost and price, or cost and target margin, and get the rest: price, markup, profit."),
                      ("📉", "Discounts and break-even", "See profit at every discount and the lowest price that still covers cost and fees.")],
        disclaimer="Fee rates are a guide checked on December 23, 2026. Category rates, promotions and taxes change, so check the marketplace's current price list before you rely on a figure. This is not tax advice.",
    ),
    cfg=dict(fee=9, fixed=0, feeVat=0, shipping=0, currency="GBP", symbol="£", vatRate=20, vatMode="none",
             note="9% already includes VAT (7.5% if you reclaim it). Add creator commission to the fee for affiliate orders."),
    fmt=dict(pre="£", post="", dec=".", grp=",", pct="%"),
)
