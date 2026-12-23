PAGE = dict(
    id="gb_amazon", order=20, lang="en", hreflang="en-GB", og_locale="en_GB", play_hl="en-GB",
    slug="amazon-uk-fee-calculator", market="Amazon.co.uk", cluster="amazon",
    switch_label="United Kingdom · Amazon.co.uk", switch_short="UK",
    link_label="Amazon fee calculator (UK)", link_note="15% referral fee",
    title="Amazon UK Fee Calculator 2026: Profit & Margin per Sale",
    description="Free Amazon UK fee calculator for Amazon.co.uk sellers. Take off the 15% referral fee, VAT and postage and see profit, margin and markup per sale.",
    og_title="Amazon UK fee calculator: what's left after Amazon's fees?",
    crumb="Amazon UK fee calculator",
    webapp_name="Amazon UK fee calculator",
    webapp_desc="Online calculator for Amazon.co.uk sellers: referral fee, VAT, postage and product cost give your profit, margin, markup and the discount you can afford before you make a loss.",
    badge="Amazon.co.uk · updated December 2026",
    h1="Amazon UK fee calculator:", h1_accent="profit on every sale",
    lead="This Amazon UK fee calculator shows what you keep from each order. Enter your cost and your selling price, and it takes off Amazon's referral fee, VAT and your postage, then shows your profit and margin.",
    pills=["15% referral fee preset", "With or without VAT", "Free, no sign-up"],
    hero_alt="Margin Pro app: margin calculation for Amazon.co.uk",
    calc_h2="Amazon UK fee calculator",
    calc_sub="The referral fee and 20% VAT are already set for Amazon.co.uk. Enter any two values, for example cost and selling price, or cost and the margin you want.",
    cta_text="The Margin Pro app keeps Amazon.co.uk as a preset, along with 25+ other marketplaces and a history of your calculations.",
    cta_btn="Get the free app",
    fees_h2="What fees does Amazon.co.uk charge?",
    fees_intro="In most categories Amazon takes a 15% referral fee from each sale, with a minimum of £0.25 per item. On top of that you pay for your selling plan and, if you use it, Fulfilment by Amazon.",
    fee_rows=[
        ("Referral fee", "15%", "\"Everything else\" and many other categories, minimum £0.25 per item"),
        ("Other categories", "mostly 8–15%", "For example Computers 7%, Clothing 5% to 15% depending on price, Jewellery 20% up to £225. See Amazon's fee list"),
        ("Professional plan", "£25 / month", "Excl. VAT, the same however many units you sell"),
        ("Individual plan", "£0.75", "Per item sold, excl. VAT, on top of the referral fee"),
        ("Fulfilment by Amazon (FBA)", "by size", "Fee per unit, enter it in Shipping"),
    ],
    fees_source="Rates as of 12 December 2026, from the Margin Pro app presets. The current fee pages on sell.amazon.co.uk and in Seller Central are what counts.",
    fees_body="""<h3>The fee is taken from the total the buyer pays</h3>
          <p>Amazon works out the referral fee on the total sales price, which is the item price plus any delivery and gift wrap charges the buyer pays. On a £24.99 item that's about £3.75, even though only £20.83 is left after 20% VAT. The calculator above counts the fee on the full price the customer pays.</p>
          <h3>VAT on Amazon's fees</h3>
          <p>Amazon's fees carry VAT. If you're VAT-registered, you reclaim it. If you're a sole trader under the VAT threshold, you can't, so it's a real cost. Pick <strong>No VAT</strong> and the calculator adds 20% VAT to the fees.</p>
          <h3>What to add yourself</h3>
          <p>The calculator doesn't know your plan fee, advertising or returns. Spread them over the units you sell each month and put the amount per order in the fixed fee field.</p>""",
    example_h2="Example: a £24.99 item on Amazon.co.uk",
    example=dict(cost=8.50, price=24.99, vatMode="included", shipping=2.95),
    example_intro="<p>You're VAT-registered. You buy an item for £8.50 excluding VAT and sell it for £24.99 including 20% VAT. You dispatch it yourself and the postage costs you £2.95. Here's how the sale breaks down:</p>",
    example_after="""<h3>What the example shows</h3>
          <p>Out of £24.99 you keep {profit}, a margin of {margin} on your sales after VAT. Amazon's {fee} is about two thirds of your profit, and your postage costs nearly as much as the fee.</p>
          <p>If you're not VAT-registered, no VAT goes to HMRC, so the same price leaves you more. You then pay VAT on the referral fee instead. Switch the calculator to <strong>No VAT</strong> to compare.</p>
          <p>If you cut the price for a sale, the fee stays at 15% of the new price. You can take up to about {breakeven} off before this item starts losing money.</p>""",
    tips_h2="How to keep more from each sale",
    tips=[
        ("Check cheap items twice", "On a £5 item the £0.25 minimum fee and your postage can eat the whole margin. Work out bundles or multipacks before you list."),
        ("Put FBA in per unit", "Enter the FBA fee for your size tier in the Shipping field. You'll see straight away whether Fulfilment by Amazon pays for this product."),
        ("Start from the margin you want", "Enter your cost and target margin, and the calculator gives the selling price that delivers exactly that margin after fees and VAT."),
    ],
    faq=[
        ("How much are Amazon UK fees in 2026?", "In most categories the Amazon.co.uk referral fee is 15% of the total sales price, with a minimum of £0.25 per item. Some categories are lower, for example Computers at 7%. On top of that you pay £25 a month excl. VAT on the Professional plan, or £0.75 per item sold on the Individual plan, plus FBA fees per unit if you use FBA."),
        ("What are Amazon seller fees in the UK on a £20 item?", "In a 15% category the referral fee on a £20 sale is £3.00. On the Individual plan add £0.75. Then take off VAT if you're registered, your postage or FBA fee, and your product cost. Enter the numbers in the calculator above to see each deduction."),
        ("How do I work out my profit on Amazon UK?", "Profit = selling price − VAT − referral fee − postage or FBA − product cost. The calculator does this for you and shows every deduction, plus your margin and markup."),
        ("What if I'm not VAT-registered?", "Below the VAT threshold you don't pay VAT out of your selling price, but you can't reclaim the VAT on Amazon's fees either. Choose <strong>No VAT</strong> in the calculator and it counts 20% VAT on the fees as a cost. VAT registration is required once your taxable turnover passes £90,000."),
        ("Is there an app for this?", "Yes. Margin Pro for Android is free, works offline and has presets for Amazon.co.uk, eBay, Etsy and many other marketplaces, plus a discount table and a calculation history."),
    ],
    cfg=dict(fee=15, fixed=0, feeVat=20, shipping=0, currency="GBP", symbol="£", vatRate=20, vatMode="included",
             note="Minimum fee £0.25 per item. Put FBA fees or your postage in Shipping."),
    fmt=dict(pre="£", post="", dec=".", grp=",", pct="%"),
)
