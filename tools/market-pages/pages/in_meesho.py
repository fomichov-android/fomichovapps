PAGE = dict(
    id="in_meesho", order=25, lang="en", hreflang="en-IN", og_locale="en_IN", play_hl="en-IN",
    slug="meesho-profit-calculator", market="Meesho",
    link_label="Meesho profit calculator (India)", link_note="0% commission",
    vat_term="GST",
    title="Meesho Profit Calculator 2026: GST, Shipping & Margin",
    description="Free Meesho profit calculator: 0% commission, but GST, shipping and product cost still decide your profit. See profit, margin and markup per order in rupees.",
    og_title="Meesho profit calculator: what do you earn at 0% commission?",
    crumb="Meesho profit calculator",
    webapp_name="Meesho profit calculator",
    webapp_desc="Online profit calculator for Meesho suppliers: GST, Meesho's shipping charge and your product cost give your profit, margin, markup and the discount you can afford per order.",
    badge="Meesho · updated December 2026",
    h1="Meesho profit calculator:", h1_accent="what you earn per order",
    lead="This Meesho profit calculator shows what each order really earns you. Meesho charges 0% commission, but GST, the shipping charge and your product cost still come out of the price. Enter your cost and price and see your profit in rupees.",
    pills=["0% commission preset", "GST 18% or 5%", "Free, no sign-up"],
    hero_alt="Margin Pro app: margin calculation for Meesho",
    calc_h2="Meesho profit and commission calculator",
    calc_sub="Commission is set to 0% and GST to 18%. Change the GST rate to your product's rate, put Meesho's shipping charge in Shipping, then enter any two values, for example cost and selling price.",
    cta_text="The Margin Pro app keeps Meesho as a preset, along with 25+ other marketplaces, GST rates and a history of your calculations.",
    cta_btn="Get the free app",
    fees_h2="What does a Meesho supplier actually pay?",
    fees_intro="Meesho says it charges 0% commission in every category and no collection charges on prepaid or cash on delivery orders. What you do pay is the shipping charge, return shipping when a customer returns an item, and the GST on your own sales.",
    fee_rows=[
        ("Commission", "0%", "All categories, according to Meesho's supplier pricing page"),
        ("Payment and COD collection", "₹0", "No charges on prepaid or cash on delivery orders"),
        ("Shipping", "per order", "Meesho charges you the shipping cost, with 18% GST on it. Enter it in Shipping"),
        ("Customer return", "by weight", "You pay a return shipping fee when a customer returns an item"),
        ("RTO (not delivered)", "₹0", "No return shipping fee for RTO orders"),
        ("Cancellations", "₹0", "Meesho says there are no penalties for supplier cancellations or auto-cancellations"),
    ],
    fees_source="Rates as of 12 December 2026, from the Margin Pro app presets. Meesho's pricing and shipping pages on supplier.meesho.com and the figures in your Supplier Panel are what counts.",
    fees_body="""<h3>Why 0% commission isn't 0% cost</h3>
          <p>With no commission, your profit is decided by three things: GST, shipping and what the product costs you. On a ₹499 product at 18% GST, ₹76.12 is GST before anything else comes off. Shipping then comes off on top.</p>
          <h3>Set your GST rate</h3>
          <p>The calculator starts at 18%, the standard rate. Many clothing items are taxed at 5%, so check the rate for your product's HSN code and change it in the calculator. Meesho also lets you sell without a GSTIN. If you're not registered, choose <strong>No GST</strong> and no GST is taken out of your price.</p>
          <h3>Shipping and returns</h3>
          <p>Meesho handles delivery and charges you the shipping cost, plus 18% GST on it. Take the amount for your product from the Supplier Panel and enter it in Shipping. If you claim input tax credit on that GST, enter it without GST. Customer returns cost you return shipping on top, so if your return rate is high, spread that cost over your orders and add it to the fixed fee field.</p>""",
    example_h2="Example: a ₹499 product on Meesho",
    example=dict(cost=180, price=499, vatMode="included", shipping=75),
    example_intro="<p>You're GST-registered and sell a set of storage boxes. In this example the GST rate is 18%. It costs you ₹180 excluding GST, and you list it at ₹499 including GST. For this example we assume Meesho's shipping charge is ₹75, so check the real figure for your product's weight in your Supplier Panel. Here's the breakdown:</p>",
    example_after="""<h3>What the example shows</h3>
          <p>Out of ₹499 you keep {profit}, a margin of {margin} on your sales after GST. Meesho takes no commission, yet {vat} goes to GST and {ship} to shipping, so the customer's price is far from what you earn.</p>
          <p>If your product is taxed at 5%, change the rate in the calculator. The same ₹499 then leaves you more, because less of the price is GST.</p>
          <p>A customer return costs you the return shipping fee and your profit on that order. You can cut the price by up to about {breakeven} before an order stops covering your costs, so leave room for returns before you discount.</p>""",
    tips_h2="How to earn more from each Meesho order",
    tips=[
        ("Know your shipping first", "On low-priced products the shipping charge can be bigger than your profit. Check it in the Supplier Panel before you set the price, and keep packaging light."),
        ("Plan for returns", "Every customer return costs you return shipping. If one order in ten comes back, add a tenth of that fee to the fixed fee field for each order."),
        ("Price from the margin you want", "Enter your cost and the margin you want, and the calculator gives the price that delivers it after GST and shipping."),
    ],
    faq=[
        ("How much commission does Meesho charge in 2026?", "Meesho says it charges 0% commission across all categories, with no charges for payment collection on prepaid or cash on delivery orders. You still pay the shipping charge (with 18% GST on it), return shipping on customer returns, and GST on your sales if you're registered."),
        ("How do I calculate profit on Meesho?", "Profit = selling price − GST − shipping charge − product cost. This Meesho profit calculator does the sum for you and shows each deduction, plus margin, markup and how far you can discount."),
        ("Is this a Meesho commission calculator too?", "Yes. The commission field is set to 0%, Meesho's current rate. If Meesho's terms ever change, enter the new rate and the calculator updates every figure."),
        ("Which GST rate should I use?", "Use the rate for your product's HSN code. The calculator starts at 18%, and many clothing items are taxed at 5%. If you sell without GST registration, choose <strong>No GST</strong>."),
        ("Is there an app for this?", "Yes. Margin Pro for Android is free, works offline and has presets for Meesho and 25+ other marketplaces, taxes for 60+ countries, a discount table and a calculation history."),
    ],
    cfg=dict(fee=0, fixed=0, feeVat=0, shipping=0, currency="INR", symbol="₹", vatRate=18, vatMode="included",
             note="0% commission. Put Meesho's shipping charge for your product in Shipping and set your GST rate.",
             labels=dict(locale="en-IN", vat="GST", vatNone="No GST", rowNet="Price without GST", rowVat="GST")),
    fmt=dict(pre="₹", post="", dec=".", grp=",", pct="%"),
)
