PAGE = dict(
    id="us_walmart", order=4, lang="en", hreflang="en-US", og_locale="en_US", play_hl="en",
    slug="walmart-fee-calculator", market="Walmart Marketplace",
    link_label="Walmart fee calculator (US)", link_note="15% referral fee",
    title="Walmart Fee Calculator 2026: Seller Profit & Margin (US)",
    description="Free Walmart fee calculator for Walmart Marketplace sellers: takes off the referral fee, WFS or shipping and product cost, then shows profit and margin.",
    og_title="Walmart Fee Calculator: what you keep on Walmart Marketplace",
    crumb="Walmart fee calculator",
    webapp_name="Walmart Marketplace Fee Calculator",
    webapp_desc="Online calculator for Walmart Marketplace sellers: referral fee, WFS or shipping cost and product cost give profit, margin, markup and the largest discount before a loss.",
    badge="Walmart Marketplace · updated December 2026",
    h1="Walmart fee calculator:", h1_accent="profit per order",
    lead="This Walmart fee calculator shows what each order on Walmart Marketplace leaves you. Enter your product cost and selling price, and it takes off the referral fee and your shipping or WFS cost, then shows profit and margin.",
    pills=["15% referral fee preset", "No monthly fee", "Free, no sign-up"],
    hero_alt="Margin Pro app: margin calculator for Walmart Marketplace sellers",
    calc_h2="Walmart seller fees calculator",
    calc_sub="The 15% referral fee for most Walmart categories is already filled in. Enter any two values, for example product cost and price, or product cost and the margin you want.",
    cta_text="The Margin Pro app keeps Walmart as a preset, together with 25+ other marketplaces and a history of your calculations.",
    cta_btn="Get the free app",
    fees_h2="What fees does Walmart Marketplace charge?",
    fees_intro="Walmart Marketplace has no setup or monthly fee. You pay a referral fee only when you make a sale, as a percentage of the total sales price. For the “Everything Else” category it is 15%.",
    fee_rows=[
        ("Referral fee", "15%", "“Everything Else” and many other categories, such as books"),
        ("Lower-rate categories", "6–10%", "For example personal computers 6%, major appliances 8%, tires and wheels 10%"),
        ("Tiered categories", "5–20%", "Apparel 5%, 10% or 15% by price; jewelry 20% up to $250, then 5% above"),
        ("Setup and monthly fee", "$0", "No setup, monthly or subscription fee"),
        ("Walmart Fulfillment Services (WFS)", "per unit", "Optional; fulfillment and storage fees, put the per-unit fee in Shipping"),
    ],
    fees_source="Rates as of December 12, 2026, from the Margin Pro app presets and the Walmart Marketplace pricing page (marketplace.walmart.com/pricing). Walmart's current referral fee table is what counts.",
    fees_body="""<h3>Fee on the total sales price</h3>
          <p>Walmart charges the referral fee on the total sales price, which includes the item price, shipping and handling, gift wrap and other charges. If the customer pays for shipping, enter item price plus shipping as the price and your own label cost in Shipping.</p>
          <h3>Sales tax</h3>
          <p>Walmart collects and remits sales tax on marketplace orders, so it is not part of your price and this calculator has no tax line.</p>
          <h3>Check your category</h3>
          <p>The 15% preset fits “Everything Else” and many common categories. Electronics, appliances, apparel and jewelry use other rates or price tiers. Change the fee field to your category's rate from Walmart's table before you rely on the result.</p>""",
    example_h2="Example: a $59.97 product on Walmart Marketplace",
    example=dict(cost=22, price=59.97, vatMode="none", shipping=6.8),
    example_intro="<p>You buy a set of storage bins for $22.00 and sell it for $59.97 with free shipping. Shipping the order costs you $6.80. The category is charged the standard 15%. Here is the math:</p>",
    example_after="""<h3>What the example shows</h3>
          <p>From $59.97 you keep {profit}, a margin of {margin}. Walmart's referral fee is {fee}, and that is the only marketplace fee on this order.</p>
          <p>If you use WFS, replace the $6.80 with the WFS fulfillment fee for this item and add monthly storage over the units you sell.</p>
          <p>When you lower the price, the referral fee drops with it. You can discount up to about {breakeven} before this set stops making money.</p>""",
    tips_h2="How to keep more of every Walmart sale",
    tips=[
        ("Use your category's real rate", "A product in a 6% or 8% category leaves much more than the 15% preset shows. Set the exact rate so you don't underprice."),
        ("Watch the apparel price tiers", "In apparel the rate rises from 5% to 15% as the total sales price crosses $15 and $20. A price just under a tier can leave you more than a price just over it."),
        ("Compare WFS with your own shipping", "Run the same item with your label cost and with the WFS fee in Shipping to see which leaves more profit per order."),
    ],
    faq=[
        ("How much are Walmart seller fees in 2026?", "Walmart Marketplace charges no setup or monthly fee. You pay a referral fee per sale, 15% for “Everything Else” and many categories, lower in some (for example 6% for personal computers), and tiered in apparel and jewelry. WFS fulfillment and storage fees apply only if you use WFS."),
        ("Does Walmart charge its fee on shipping?", "Yes. The referral fee is based on the total sales price, which includes item price, shipping and handling, gift wrap and other charges."),
        ("How do I calculate my Walmart profit?", "Profit = sales price − referral fee − shipping or WFS fee − product cost. The calculator above does it and shows each deduction, plus margin and markup."),
        ("Do I add sales tax to my Walmart price?", "No. Walmart collects sales tax from the customer and remits it, so you price without it and it does not reduce your margin."),
        ("Is there a Walmart fee calculator app?", "Yes. Margin Pro for Android is free, works offline and has presets for Walmart, Amazon.com, eBay, Etsy and many other marketplaces, plus a discount table and a calculation history."),
    ],
    cfg=dict(fee=15, fixed=0, feeVat=0, shipping=0, currency="USD", symbol="$", vatRate=0, vatMode="none", hideVat=True,
             note="15% fits “Everything Else”; set your category's rate. WFS fee goes in Shipping."),
    fmt=dict(pre="$", post="", dec=".", grp=",", pct="%"),
)
