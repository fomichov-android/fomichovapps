# -*- coding: utf-8 -*-
"""Texts of the Margin Pro pages, one dict per language. Used by gen.py."""

ORDER = ["en", "uk", "es", "pt", "de", "fr"]

LOCAL_MARKETS = "Walmart, TikTok Shop, Amazon.co.uk, Amazon.de, Kaufland, Cdiscount, Allegro, Meesho, Mercado Libre, Mercado Livre, Shopee, Prom, Rozetka, OLX"


def faq(q, a_html):
    import re
    plain = re.sub(r"<[^>]+>", "", a_html).replace("&nbsp;", " ").replace("&amp;", "&")
    return (q, a_html, " ".join(plain.split()))


EN = dict(
    hreflang="en", short="EN", lang_name="English", lang_label="Language", og_locale="en_US", play_hl="en",
    home="en", privacy="privacy-policy-en.html", privacy_label="Privacy Policy", shots="en",
    title="Margin Calculator Online — Profit Margin & Markup | Margin Pro",
    description="Free online margin calculator: enter any 2 of cost, price, margin, markup or profit and get the rest, with VAT included or on top. Etsy, Amazon and eBay fees in the Margin Pro app.",
    og_title="Free Margin & Markup Calculator — Margin Pro",
    crumb="Margin Pro: Margin Calculator",
    webapp_name="Online Profit Margin & Markup Calculator",
    webapp_desc="Enter any two of cost, selling price, margin, markup or profit; the calculator finds the rest, with VAT included or added on top, and shows the maximum discount without loss.",
    app_desc="Margin Pro is a profit margin and markup calculator for sellers: any 2 of 5 values, Etsy, Amazon, eBay and local marketplace fees, VAT and taxes for 60+ countries, discount table, break-even chart and marketplace comparison.",
    all_apps="All Apps", install="Install from Google Play",
    badge="Free online calculator + Android app",
    h1="Margin calculator:", h1_accent="price, margin and markup from any 2 numbers.",
    lead="Know your cost and want a 30% margin? Know the price and the markup? Enter any two values and see the rest, with VAT included or on top. For Etsy, Amazon and eBay fees and taxes, use the free Margin Pro app.",
    hero_calc_btn="Calculate online ↓", hero_app_btn="Get the app",
    pills=["No sign-up", "VAT included or on top", "Same formulas as the app"],
    hero_img_alt="Margin Pro app: profit, margin and markup calculator",
    calc_h2="Profit margin and markup calculator",
    calc_sub="Fill in any two fields: cost, selling price, margin, markup or profit. The other three are calculated instantly. Margin and markup are counted from the price without VAT.",
    noscript="Turn on JavaScript to use the calculator, or install the free Margin Pro app.",
    calc_cta_text="Selling on Etsy, Amazon or eBay? The app deducts marketplace fees, shipping and taxes and shows what you really keep.",
    calc_cta_btn="Count with fees in the app",
    formulas_h2="Margin vs markup: formulas and examples",
    formulas_intro="Both show profit in percent, but from a different base. Mixing them up is the most common pricing mistake.",
    formulas_body="""        <h3>Formulas</h3>
        <code class="mp-formula">Profit = Price − Cost</code>
        <code class="mp-formula">Margin = Profit ÷ Price × 100%</code>
        <code class="mp-formula">Markup = Profit ÷ Cost × 100%</code>
        <h3>Example</h3>
        <p>You buy an item for <strong>80</strong> and sell it for <strong>100</strong>. Profit is 20. Margin is 20 ÷ 100 = <strong>20%</strong>, markup is 20 ÷ 80 = <strong>25%</strong>. Same deal, two different percentages.</p>
        <h3>Price from cost and the margin you want</h3>
        <code class="mp-formula">Price = Cost ÷ (1 − Margin)</code>
        <p>For a 30% margin on a cost of 70: 70 ÷ 0.7 = <strong>100</strong>. Adding 30% to the cost (70 × 1.3 = 91) gives only a 23% margin.</p>
        <h3>Markup to margin</h3>
        <table class="mp-table"><thead><tr><th>Markup</th><th>Margin</th></tr></thead><tbody>
          <tr><td>25%</td><td>20%</td></tr><tr><td>33.3%</td><td>25%</td></tr><tr><td>50%</td><td>33.3%</td></tr>
          <tr><td>100%</td><td>50%</td></tr><tr><td>200%</td><td>66.7%</td></tr></tbody></table>
        <h3>VAT</h3>
        <p>Margin and markup are counted from the price without VAT, because VAT is not your money. If the price of 120 includes 20% VAT, your revenue is 120 ÷ 1.2 = 100.</p>""",
    features_kicker="In the Margin Pro app",
    features_h2="What the free app adds",
    features_intro="The online calculator covers the basics. Margin Pro for Android counts everything between the customer's payment and your pocket.",
    features=[
        dict(icon="🏪", title="Marketplace fees built in", text="Etsy, Amazon and eBay presets plus local ones: " + LOCAL_MARKETS + " and more. Fixed fee per order and VAT on fees are included."),
        dict(icon="🧾", title="VAT and taxes for 60+ countries", text="Your country is detected automatically. VAT, GST or sales tax included or on top, tax on revenue or on profit, detailed tax regimes for 11 countries."),
        dict(icon="🏷️", title="Discount table and break-even chart", text="Every discount from 0 to 100% with price, profit and margin. The chart shows where profit hits zero. Pick a discount and set it as the new price."),
        dict(icon="⚖️", title="Compare marketplaces", text="New in 3.3: the Markets tab shows the profit of the same product on each marketplace side by side. Full comparison in Pro, or free for 24 hours after a short video."),
        dict(icon="📦", title="Batches, shipping and your presets", text="Quantity, shipping and packaging per order, with profit for the whole batch in one line. Save up to 20 of your own fee and tax presets."),
        dict(icon="📑", title="History, 15 languages, dark theme", text="Every calculation is saved and searchable. Pro backs up your history to a file and restores it on a new phone."),
    ],
    compare_h2="Online calculator or app?",
    compare_head=["Online here", "Margin Pro app"],
    compare_rows=[
        ("Any 2 of 5 values", '<span class="mp-free">✓</span>', '<span class="mp-free">✓</span>'),
        ("VAT included or on top", '<span class="mp-free">✓</span>', '<span class="mp-free">✓</span>'),
        ("Etsy, Amazon, eBay and local marketplace fees", "—", '<span class="mp-free">✓</span>'),
        ("Taxes on revenue or profit, 60+ countries", "—", '<span class="mp-free">✓</span>'),
        ("Discounts", "4 steps", "0–100% + chart"),
        ("Compare marketplaces", "—", '<span class="mp-pro">Pro</span> or 24 h free'),
        ("Quantity, shipping, packaging", "—", '<span class="mp-free">✓</span>'),
        ("History and own presets", "—", '<span class="mp-free">✓</span>'),
    ],
    pricing_note="Margin Pro is free with ads. Pro is a one-time purchase: no ads, full marketplace comparison, backup and restore of your history. Tax and fee rates are approximate; check your marketplace's terms.",
    shots_h2="Margin Pro on your phone",
    shot_captions=[("chart", "Break-even chart"), ("history", "Calculation history"), ("settings", "Language, tax country and Pro")],
    faq_h2="Frequently asked questions",
    faq=[
        faq("What is the difference between margin and markup?", "<strong>Margin</strong> is profit as a share of the selling price: profit ÷ price. <strong>Markup</strong> is profit as a share of cost: profit ÷ cost. Buying at 80 and selling at 100 is a 20% margin but a 25% markup. Margin is always below 100%, markup can be any size."),
        faq("How do I calculate the selling price from cost and margin?", "Divide the cost by (1 − margin). For a cost of 70 and a 30% margin: 70 ÷ 0.7 = 100. In the calculator above, enter the cost and the margin and the price appears instantly."),
        faq("Is margin calculated with or without VAT?", "Without VAT. VAT goes to the state, so margin and markup are counted from the price without VAT. Choose “Included in price” if your price already contains VAT, or “Added on top” if VAT is added at checkout."),
        faq("What is the maximum discount without loss?", "It is the discount at which profit falls to zero. Without fees and taxes it equals your margin: with a 20% margin you can give up to 20% off. With marketplace fees and taxes it is lower, and the Margin Pro app shows the exact figure."),
        faq("Does Margin Pro count Etsy, Amazon and eBay fees?", "Yes. The app has presets for Etsy, Amazon and eBay and local marketplaces in many countries, including fixed fees per order and VAT on fees for sellers who are not VAT-registered. You can also enter your own fee."),
        faq("Is it free?", "The online calculator is free with no sign-up. The Margin Pro app is free with ads; Pro is a one-time purchase that removes ads and adds marketplace comparison and history backup."),
    ],
    bottom_h2="Count your real profit, fees included",
    bottom_text="Install Margin Pro and see what's left after Etsy, Amazon or eBay fees, shipping and taxes, before you set the price or give a discount.",
    bottom_btn="Download free from Google Play",
    built_by="Built by Maksym Fomichov", support="Support",
    sticky_sub="Margin calculator with fees", sticky_btn="Install Free",
)

UK = dict(
    hreflang="uk", short="UA", lang_name="Українська", lang_label="Мова", og_locale="uk_UA", play_hl="uk",
    home="uk", privacy="privacy-policy.html", privacy_label="Політика конфіденційності", shots="uk",
    title="Калькулятор маржі й націнки онлайн — ціна, ПДВ | Margin Pro",
    description="Безкоштовний калькулятор маржі й націнки онлайн: введіть 2 з 5 значень (собівартість, ціна, маржа, націнка, прибуток) і отримайте решту з ПДВ. Комісії Prom, Rozetka, OLX — у застосунку.",
    og_title="Калькулятор маржі й націнки онлайн — Margin Pro",
    crumb="Margin Pro: калькулятор маржі",
    webapp_name="Калькулятор маржі й націнки онлайн",
    webapp_desc="Введіть будь-які два значення з п'яти: собівартість, ціна продажу, маржа, націнка або прибуток. Калькулятор порахує решту з ПДВ (включено або зверху) і покаже найбільшу знижку без збитку.",
    app_desc="Margin Pro — калькулятор маржі й націнки для продавців: 2 з 5 значень, комісії Prom, Rozetka, OLX, Kasta, Etsy, Amazon, eBay, ПДВ і податки ФОП, таблиця знижок, графік беззбитковості й порівняння майданчиків.",
    all_apps="Усі застосунки", install="Встановити з Google Play",
    badge="Безкоштовний калькулятор онлайн + застосунок",
    h1="Калькулятор маржі:", h1_accent="ціна, маржа й націнка з будь-яких 2 чисел.",
    lead="Знаєте собівартість і хочете 30 % маржі? Знаєте ціну й націнку? Введіть будь-які два значення й побачите решту, з ПДВ включено або зверху. Комісії Prom, Rozetka, OLX і податки ФОП рахує безкоштовний застосунок Margin Pro.",
    hero_calc_btn="Порахувати онлайн ↓", hero_app_btn="Завантажити застосунок",
    pills=["Без реєстрації", "ПДВ включено або зверху", "Ті самі формули, що в застосунку"],
    hero_img_alt="Застосунок Margin Pro: калькулятор прибутку, маржі й націнки",
    calc_h2="Калькулятор маржі й націнки",
    calc_sub="Заповніть будь-які два поля: собівартість, ціну продажу, маржу, націнку або прибуток. Три інші порахуються одразу. Маржа й націнка рахуються від ціни без ПДВ.",
    noscript="Увімкніть JavaScript, щоб користуватися калькулятором, або встановіть безкоштовний застосунок Margin Pro.",
    calc_cta_text="Продаєте на Prom, Rozetka, OLX чи Etsy? Застосунок віднімає комісії майданчика, доставку й податки ФОП і показує, що лишається вам.",
    calc_cta_btn="Порахувати з комісіями в застосунку",
    formulas_h2="Маржа й націнка: формули та приклади",
    formulas_intro="Обидві показують прибуток у відсотках, але від різної бази. Плутати їх — найчастіша помилка в ціноутворенні.",
    formulas_body="""        <h3>Формули</h3>
        <code class="mp-formula">Прибуток = Ціна − Собівартість</code>
        <code class="mp-formula">Маржа = Прибуток ÷ Ціна × 100 %</code>
        <code class="mp-formula">Націнка = Прибуток ÷ Собівартість × 100 %</code>
        <h3>Приклад</h3>
        <p>Купуєте товар за <strong>80</strong> і продаєте за <strong>100</strong>. Прибуток 20. Маржа 20 ÷ 100 = <strong>20 %</strong>, націнка 20 ÷ 80 = <strong>25 %</strong>. Та сама угода, два різні відсотки.</p>
        <h3>Ціна із собівартості й бажаної маржі</h3>
        <code class="mp-formula">Ціна = Собівартість ÷ (1 − Маржа)</code>
        <p>Для маржі 30 % при собівартості 70: 70 ÷ 0,7 = <strong>100</strong>. Якщо просто додати 30 % до собівартості (70 × 1,3 = 91), маржа буде лише 23 %.</p>
        <h3>Націнка → маржа</h3>
        <table class="mp-table"><thead><tr><th>Націнка</th><th>Маржа</th></tr></thead><tbody>
          <tr><td>25 %</td><td>20 %</td></tr><tr><td>33,3 %</td><td>25 %</td></tr><tr><td>50 %</td><td>33,3 %</td></tr>
          <tr><td>100 %</td><td>50 %</td></tr><tr><td>200 %</td><td>66,7 %</td></tr></tbody></table>
        <h3>ПДВ</h3>
        <p>Маржа й націнка рахуються від ціни без ПДВ, бо ПДВ — не ваші гроші. Якщо ціна 120 грн включає 20 % ПДВ, ваша виручка 120 ÷ 1,2 = 100 грн.</p>""",
    features_kicker="У застосунку Margin Pro",
    features_h2="Що додає безкоштовний застосунок",
    features_intro="Онлайн-калькулятор рахує основне. Margin Pro для Android рахує все між оплатою покупця й вашою кишенею.",
    features=[
        dict(icon="🏪", title="Комісії майданчиків", text="Prom, Rozetka, OLX, Kasta, а також Etsy, Amazon, eBay і місцеві майданчики інших країн. Фіксована комісія за замовлення й ПДВ на комісію для ФОП без ПДВ враховані."),
        dict(icon="🧾", title="ПДВ і податки ФОП", text="ФОП 1–3 групи, загальна система, ТОВ, ПДВ включено або зверху, податок з виручки чи з прибутку. Ставки для понад 60 країн, детальні режими для 11."),
        dict(icon="🏷️", title="Таблиця знижок і графік", text="Кожна знижка від 0 до 100 % з ціною, прибутком і маржею. Графік показує, де прибуток падає до нуля. Оберіть знижку й зробіть її новою ціною."),
        dict(icon="⚖️", title="Порівняння майданчиків", text="Нове в 3.3: вкладка «Майданчики» показує прибуток того самого товару на кожному майданчику поруч. Повне порівняння в Pro або безкоштовно на 24 години після короткого відео."),
        dict(icon="📦", title="Партії, доставка, свої пресети", text="Кількість, доставка й пакування на замовлення, прибуток з усієї партії одним рядком. До 20 власних пресетів комісій і податків."),
        dict(icon="📑", title="Історія, 15 мов, темна тема", text="Кожен розрахунок зберігається, є пошук. Pro зберігає історію у файл і відновлює її на новому телефоні."),
    ],
    compare_h2="Калькулятор онлайн чи застосунок?",
    compare_head=["Тут онлайн", "Застосунок Margin Pro"],
    compare_rows=[
        ("Будь-які 2 з 5 значень", '<span class="mp-free">✓</span>', '<span class="mp-free">✓</span>'),
        ("ПДВ включено або зверху", '<span class="mp-free">✓</span>', '<span class="mp-free">✓</span>'),
        ("Комісії Prom, Rozetka, OLX, Etsy, Amazon, eBay", "немає", '<span class="mp-free">✓</span>'),
        ("Податки ФОП і 60+ країн", "немає", '<span class="mp-free">✓</span>'),
        ("Знижки", "4 кроки", "0–100 % + графік"),
        ("Порівняння майданчиків", "немає", '<span class="mp-pro">Pro</span> або 24 год безкоштовно'),
        ("Кількість, доставка, пакування", "немає", '<span class="mp-free">✓</span>'),
        ("Історія й свої пресети", "немає", '<span class="mp-free">✓</span>'),
    ],
    pricing_note="Margin Pro безкоштовний з рекламою. Pro купується один раз: без реклами, повне порівняння майданчиків, резервна копія й відновлення історії. Ставки податків і комісій орієнтовні, умови майданчика варто перевіряти.",
    shots_h2="Margin Pro у телефоні",
    shot_captions=[("chart", "Графік беззбитковості"), ("history", "Історія розрахунків"), ("settings", "Мова, країна для податків і Pro")],
    faq_h2="Часті запитання",
    faq=[
        faq("Чим маржа відрізняється від націнки?", "<strong>Маржа</strong>: частка прибутку в ціні продажу: прибуток ÷ ціна. <strong>Націнка</strong>: частка прибутку від собівартості: прибуток ÷ собівартість. Купили за 80, продали за 100: маржа 20 %, націнка 25 %. Маржа завжди менша за 100 %, націнка може бути будь-якою."),
        faq("Як порахувати ціну продажу із собівартості й маржі?", "Поділіть собівартість на (1 − маржа). Собівартість 70 і маржа 30 %: 70 ÷ 0,7 = 100. У калькуляторі вище введіть собівартість і маржу, і ціна з'явиться одразу."),
        faq("Маржа рахується з ПДВ чи без?", "Без ПДВ. ПДВ іде державі, тому маржа й націнка рахуються від ціни без ПДВ. Оберіть «Включено в ціну», якщо ваша ціна вже з ПДВ, або «Зверху», якщо ПДВ додається до ціни."),
        faq("Яка найбільша знижка без збитку?", "Це знижка, за якої прибуток падає до нуля. Без комісій і податків вона дорівнює маржі: з маржею 20 % можна дати до 20 % знижки. З комісіями майданчика й податками вона менша, і застосунок Margin Pro показує точну цифру."),
        faq("Чи враховує Margin Pro комісії Prom, Rozetka й OLX?", "Так. У застосунку є пресети Prom, Rozetka, OLX, Kasta, а також Etsy, Amazon, eBay і місцевих майданчиків багатьох країн, з фіксованою комісією за замовлення й ПДВ на комісію для ФОП без ПДВ. Можна ввести й свою комісію."),
        faq("Це безкоштовно?", "Онлайн-калькулятор безкоштовний і без реєстрації. Застосунок Margin Pro безкоштовний з рекламою; Pro купується один раз, прибирає рекламу й додає порівняння майданчиків і резервну копію історії."),
    ],
    bottom_h2="Рахуйте справжній прибуток з комісіями",
    bottom_text="Встановіть Margin Pro й побачте, що лишається після комісій Prom, Rozetka, OLX чи Etsy, доставки й податків, ще до того, як ставити ціну чи давати знижку.",
    bottom_btn="Завантажити безкоштовно з Google Play",
    built_by="Розробник Максим Фомічов", support="Підтримка",
    sticky_sub="Калькулятор маржі з комісіями", sticky_btn="Встановити",
)

ES = dict(
    hreflang="es", short="ES", lang_name="Español", lang_label="Idioma", og_locale="es_ES", play_hl="es-419",
    home="es", privacy="privacy-policy-en.html", privacy_label="Política de privacidad", shots="es",
    title="Calculadora de margen de ganancia y markup online | Margin Pro",
    description="Calculadora de margen gratis: ingresa 2 de 5 valores (costo, precio, margen, markup o ganancia) y obtén el resto, con IVA incluido o aparte. Comisiones de Mercado Libre, Amazon y eBay en la app.",
    og_title="Calculadora de margen y markup gratis — Margin Pro",
    crumb="Margin Pro: calculadora de margen",
    webapp_name="Calculadora de margen de ganancia y markup online",
    webapp_desc="Ingresa dos valores cualesquiera entre costo, precio de venta, margen, markup o ganancia; la calculadora encuentra el resto, con IVA incluido o aparte, y muestra el descuento máximo sin pérdida.",
    app_desc="Margin Pro es una calculadora de margen y markup para vendedores: 2 de 5 valores, comisiones de Mercado Libre, Amazon, eBay y Etsy, IVA e impuestos de más de 60 países, tabla de descuentos, gráfico de punto de equilibrio y comparación de marketplaces.",
    all_apps="Todas las apps", install="Instalar desde Google Play",
    badge="Calculadora online gratis + app Android",
    h1="Calculadora de margen:", h1_accent="precio, margen y markup con 2 números.",
    lead="¿Sabes el costo y quieres un 30 % de margen? ¿Sabes el precio y el markup? Ingresa dos valores y verás el resto, con IVA incluido o aparte. Para las comisiones de Mercado Libre, Amazon o eBay y los impuestos, usa la app gratuita Margin Pro.",
    hero_calc_btn="Calcular online ↓", hero_app_btn="Descargar la app",
    pills=["Sin registro", "IVA incluido o aparte", "Mismas fórmulas que la app"],
    hero_img_alt="App Margin Pro: calculadora de ganancia, margen y markup",
    calc_h2="Calculadora de margen de ganancia y markup",
    calc_sub="Completa dos campos cualesquiera: costo, precio de venta, margen, markup o ganancia. Los otros tres se calculan al instante. El margen y el markup se calculan sobre el precio sin IVA.",
    noscript="Activa JavaScript para usar la calculadora o instala la app gratuita Margin Pro.",
    calc_cta_text="¿Vendes en Mercado Libre, Amazon o eBay? La app descuenta comisiones, envío e impuestos y muestra lo que realmente te queda.",
    calc_cta_btn="Calcular con comisiones en la app",
    formulas_h2="Margen y markup: fórmulas y ejemplos",
    formulas_intro="Los dos expresan la ganancia en porcentaje, pero sobre una base distinta. Confundirlos es el error de precios más común.",
    formulas_body="""        <h3>Fórmulas</h3>
        <code class="mp-formula">Ganancia = Precio − Costo</code>
        <code class="mp-formula">Margen = Ganancia ÷ Precio × 100 %</code>
        <code class="mp-formula">Markup = Ganancia ÷ Costo × 100 %</code>
        <h3>Ejemplo</h3>
        <p>Compras un producto en <strong>80</strong> y lo vendes en <strong>100</strong>. La ganancia es 20. El margen es 20 ÷ 100 = <strong>20 %</strong> y el markup (recargo sobre el costo) es 20 ÷ 80 = <strong>25 %</strong>. La misma venta, dos porcentajes distintos.</p>
        <h3>Precio a partir del costo y el margen deseado</h3>
        <code class="mp-formula">Precio = Costo ÷ (1 − Margen)</code>
        <p>Para un margen del 30 % con un costo de 70: 70 ÷ 0,7 = <strong>100</strong>. Si solo sumas un 30 % al costo (70 × 1,3 = 91), el margen es apenas del 23 %.</p>
        <h3>De markup a margen</h3>
        <table class="mp-table"><thead><tr><th>Markup</th><th>Margen</th></tr></thead><tbody>
          <tr><td>25 %</td><td>20 %</td></tr><tr><td>33,3 %</td><td>25 %</td></tr><tr><td>50 %</td><td>33,3 %</td></tr>
          <tr><td>100 %</td><td>50 %</td></tr><tr><td>200 %</td><td>66,7 %</td></tr></tbody></table>
        <h3>IVA</h3>
        <p>El margen y el markup se calculan sobre el precio sin IVA, porque el IVA no es tu dinero. Si el precio de 116 incluye un 16 % de IVA, tu ingreso es 116 ÷ 1,16 = 100.</p>""",
    features_kicker="En la app Margin Pro",
    features_h2="Lo que agrega la app gratuita",
    features_intro="La calculadora online cubre lo básico. Margin Pro para Android calcula todo lo que pasa entre el pago del cliente y tu bolsillo.",
    features=[
        dict(icon="🏪", title="Comisiones de marketplaces", text="Mercado Libre (México y Argentina), Amazon, eBay y Etsy, además de marketplaces locales de otros países. Incluye la tarifa fija por pedido y el IVA sobre las comisiones."),
        dict(icon="🧾", title="IVA e impuestos de más de 60 países", text="Tu país se detecta automáticamente. IVA incluido o aparte, impuesto sobre ingresos o sobre ganancia, regímenes detallados para 11 países."),
        dict(icon="🏷️", title="Tabla de descuentos y gráfico", text="Cada descuento del 0 al 100 % con precio, ganancia y margen. El gráfico muestra dónde la ganancia llega a cero. Elige un descuento y úsalo como nuevo precio."),
        dict(icon="⚖️", title="Comparar marketplaces", text="Nuevo en 3.3: la pestaña «Mercados» muestra la ganancia del mismo producto en cada marketplace lado a lado. Comparación completa en Pro o gratis 24 horas tras un video corto."),
        dict(icon="📦", title="Lotes, envío y tus presets", text="Cantidad, envío y empaque por pedido, con la ganancia de todo el lote en una línea. Guarda hasta 20 presets propios de comisiones e impuestos."),
        dict(icon="📑", title="Historial, 15 idiomas, tema oscuro", text="Cada cálculo se guarda y se puede buscar. Pro hace una copia de seguridad del historial en un archivo y la restaura en un teléfono nuevo."),
    ],
    compare_h2="¿Calculadora online o app?",
    compare_head=["Aquí online", "App Margin Pro"],
    compare_rows=[
        ("2 de 5 valores cualesquiera", '<span class="mp-free">✓</span>', '<span class="mp-free">✓</span>'),
        ("IVA incluido o aparte", '<span class="mp-free">✓</span>', '<span class="mp-free">✓</span>'),
        ("Comisiones de Mercado Libre, Amazon, eBay, Etsy", "—", '<span class="mp-free">✓</span>'),
        ("Impuestos sobre ingresos o ganancia, 60+ países", "—", '<span class="mp-free">✓</span>'),
        ("Descuentos", "4 pasos", "0–100 % + gráfico"),
        ("Comparar marketplaces", "—", '<span class="mp-pro">Pro</span> o 24 h gratis'),
        ("Cantidad, envío, empaque", "—", '<span class="mp-free">✓</span>'),
        ("Historial y presets propios", "—", '<span class="mp-free">✓</span>'),
    ],
    pricing_note="Margin Pro es gratis con anuncios. Pro es un pago único: sin anuncios, comparación completa de marketplaces, copia de seguridad y restauración del historial. Las tasas de impuestos y comisiones son aproximadas; revisa las condiciones de tu marketplace.",
    shots_h2="Margin Pro en tu teléfono",
    shot_captions=[("chart", "Gráfico del punto de equilibrio"), ("history", "Historial de cálculos"), ("settings", "Idioma, país de impuestos y Pro")],
    faq_h2="Preguntas frecuentes",
    faq=[
        faq("¿Cuál es la diferencia entre margen y markup?", "El <strong>margen</strong> es la ganancia como parte del precio de venta: ganancia ÷ precio. El <strong>markup</strong> es la ganancia como parte del costo: ganancia ÷ costo. Comprar en 80 y vender en 100 da un margen del 20 % pero un markup del 25 %. El margen siempre es menor que 100 %; el markup puede ser de cualquier tamaño."),
        faq("¿Cómo calculo el precio de venta a partir del costo y el margen?", "Divide el costo entre (1 − margen). Con un costo de 70 y un margen del 30 %: 70 ÷ 0,7 = 100. En la calculadora de arriba ingresa el costo y el margen y el precio aparece al instante."),
        faq("¿El margen se calcula con o sin IVA?", "Sin IVA. El IVA va al Estado, así que el margen y el markup se calculan sobre el precio sin IVA. Elige «Incluido en el precio» si tu precio ya tiene IVA, o «Aparte» si el IVA se suma al cobrar."),
        faq("¿Cuál es el descuento máximo sin pérdida?", "Es el descuento con el que la ganancia llega a cero. Sin comisiones ni impuestos es igual a tu margen: con un margen del 20 % puedes descontar hasta un 20 %. Con comisiones e impuestos es menor, y la app Margin Pro muestra la cifra exacta."),
        faq("¿Margin Pro calcula las comisiones de Mercado Libre, Amazon y eBay?", "Sí. La app tiene presets de Mercado Libre, Amazon, eBay, Etsy y marketplaces locales de muchos países, con la tarifa fija por pedido y el IVA sobre la comisión. También puedes ingresar tu propia comisión."),
        faq("¿Es gratis?", "La calculadora online es gratis y sin registro. La app Margin Pro es gratis con anuncios; Pro es un pago único que quita los anuncios y agrega la comparación de marketplaces y la copia de seguridad del historial."),
    ],
    bottom_h2="Calcula tu ganancia real, con comisiones",
    bottom_text="Instala Margin Pro y mira lo que te queda después de las comisiones de Mercado Libre, Amazon o eBay, el envío y los impuestos, antes de fijar el precio o dar un descuento.",
    bottom_btn="Descargar gratis en Google Play",
    built_by="Creado por Maksym Fomichov", support="Soporte",
    sticky_sub="Calculadora de margen con comisiones", sticky_btn="Instalar gratis",
)

PT = dict(
    hreflang="pt", short="PT", lang_name="Português", lang_label="Idioma", og_locale="pt_BR", play_hl="pt-BR",
    home="pt", privacy="privacy-policy-en.html", privacy_label="Política de privacidade", shots="pt",
    title="Calculadora de markup e margem de lucro online | Margin Pro",
    description="Calculadora de markup e margem grátis: digite 2 de 5 valores (custo, preço, margem, markup ou lucro) e veja o resto, com imposto incluso ou por fora. Taxas do Mercado Livre e Shopee no app.",
    og_title="Calculadora de markup e margem grátis — Margin Pro",
    crumb="Margin Pro: calculadora de margem",
    webapp_name="Calculadora de markup e margem de lucro online",
    webapp_desc="Digite dois valores quaisquer entre custo, preço de venda, margem, markup ou lucro; a calculadora encontra o resto, com imposto incluso ou por fora, e mostra o desconto máximo sem prejuízo.",
    app_desc="Margin Pro é uma calculadora de margem e markup para vendedores: 2 de 5 valores, taxas do Mercado Livre, Shopee, Amazon, eBay e Etsy, impostos de mais de 60 países, tabela de descontos, gráfico do ponto de equilíbrio e comparação de marketplaces.",
    all_apps="Todos os apps", install="Instalar pelo Google Play",
    badge="Calculadora online grátis + app Android",
    h1="Calculadora de markup e margem:", h1_accent="preço, margem e lucro com 2 números.",
    lead="Sabe o custo e quer 30 % de margem? Sabe o preço e o markup? Digite dois valores e veja o resto, com imposto incluso ou por fora. Para as taxas do Mercado Livre, Shopee ou Amazon e os impostos, use o app grátis Margin Pro.",
    hero_calc_btn="Calcular online ↓", hero_app_btn="Baixar o app",
    pills=["Sem cadastro", "Imposto incluso ou por fora", "Mesmas fórmulas do app"],
    hero_img_alt="App Margin Pro: calculadora de lucro, margem e markup",
    calc_h2="Calculadora de margem de lucro e markup",
    calc_sub="Preencha dois campos quaisquer: custo, preço de venda, margem, markup ou lucro. Os outros três são calculados na hora. Margem e markup são calculados sobre o preço sem imposto.",
    noscript="Ative o JavaScript para usar a calculadora ou instale o app grátis Margin Pro.",
    calc_cta_text="Vende no Mercado Livre, Shopee ou Amazon? O app desconta as taxas do marketplace, o frete e os impostos e mostra o que realmente sobra.",
    calc_cta_btn="Calcular com taxas no app",
    formulas_h2="Margem e markup: fórmulas e exemplos",
    formulas_intro="Os dois mostram o lucro em porcentagem, mas sobre bases diferentes. Confundir os dois é o erro de preço mais comum.",
    formulas_body="""        <h3>Fórmulas</h3>
        <code class="mp-formula">Lucro = Preço − Custo</code>
        <code class="mp-formula">Margem = Lucro ÷ Preço × 100 %</code>
        <code class="mp-formula">Markup = Lucro ÷ Custo × 100 %</code>
        <h3>Exemplo</h3>
        <p>Você compra um produto por <strong>80</strong> e vende por <strong>100</strong>. O lucro é 20. A margem é 20 ÷ 100 = <strong>20 %</strong> e o markup é 20 ÷ 80 = <strong>25 %</strong>. A mesma venda, duas porcentagens diferentes.</p>
        <h3>Preço a partir do custo e da margem desejada</h3>
        <code class="mp-formula">Preço = Custo ÷ (1 − Margem)</code>
        <p>Para 30 % de margem com custo de 70: 70 ÷ 0,7 = <strong>100</strong>. Se você só somar 30 % ao custo (70 × 1,3 = 91), a margem fica em apenas 23 %.</p>
        <h3>Markup multiplicador</h3>
        <p>Muitos lojistas usam o markup como multiplicador: preço = custo × multiplicador. Multiplicador 1,5 = markup de 50 % = margem de 33,3 %.</p>
        <table class="mp-table"><thead><tr><th>Markup</th><th>Multiplicador</th><th>Margem</th></tr></thead><tbody>
          <tr><td>25 %</td><td>1,25</td><td>20 %</td></tr><tr><td>33,3 %</td><td>1,33</td><td>25 %</td></tr><tr><td>50 %</td><td>1,5</td><td>33,3 %</td></tr>
          <tr><td>100 %</td><td>2</td><td>50 %</td></tr><tr><td>200 %</td><td>3</td><td>66,7 %</td></tr></tbody></table>
        <h3>Impostos sobre a venda</h3>
        <p>Margem e markup são calculados sobre o preço sem o imposto que vai para o governo. Se o preço de 120 inclui 20 % de imposto, sua receita é 120 ÷ 1,2 = 100. No app Margin Pro você também desconta o imposto sobre o faturamento (por exemplo, Simples Nacional).</p>""",
    features_kicker="No app Margin Pro",
    features_h2="O que o app grátis acrescenta",
    features_intro="A calculadora online cobre o básico. O Margin Pro para Android calcula tudo o que acontece entre o pagamento do cliente e o seu bolso.",
    features=[
        dict(icon="🏪", title="Taxas dos marketplaces", text="Mercado Livre e Shopee (Brasil), Amazon, eBay e Etsy, além de marketplaces locais de outros países. Inclui a tarifa fixa por pedido e o imposto sobre as taxas."),
        dict(icon="🧾", title="Impostos de mais de 60 países", text="Seu país é detectado automaticamente. Imposto incluso ou por fora, imposto sobre o faturamento (MEI, Simples Nacional) ou sobre o lucro, regimes detalhados para 11 países."),
        dict(icon="🏷️", title="Tabela de descontos e gráfico", text="Cada desconto de 0 a 100 % com preço, lucro e margem. O gráfico mostra onde o lucro chega a zero. Escolha um desconto e use como novo preço."),
        dict(icon="⚖️", title="Comparar marketplaces", text="Novo na 3.3: a aba «Mercados» mostra o lucro do mesmo produto em cada marketplace lado a lado. Comparação completa no Pro ou grátis por 24 horas após um vídeo curto."),
        dict(icon="📦", title="Lotes, frete e seus presets", text="Quantidade, frete e embalagem por pedido, com o lucro do lote inteiro em uma linha. Salve até 20 presets próprios de taxas e impostos."),
        dict(icon="📑", title="Histórico, 15 idiomas, tema escuro", text="Cada cálculo é salvo e pode ser pesquisado. O Pro faz backup do histórico em arquivo e restaura em um celular novo."),
    ],
    compare_h2="Calculadora online ou app?",
    compare_head=["Aqui online", "App Margin Pro"],
    compare_rows=[
        ("2 de 5 valores quaisquer", '<span class="mp-free">✓</span>', '<span class="mp-free">✓</span>'),
        ("Imposto incluso ou por fora", '<span class="mp-free">✓</span>', '<span class="mp-free">✓</span>'),
        ("Taxas do Mercado Livre, Shopee, Amazon, eBay, Etsy", "—", '<span class="mp-free">✓</span>'),
        ("Imposto sobre faturamento ou lucro, 60+ países", "—", '<span class="mp-free">✓</span>'),
        ("Descontos", "4 passos", "0–100 % + gráfico"),
        ("Comparar marketplaces", "—", '<span class="mp-pro">Pro</span> ou 24 h grátis'),
        ("Quantidade, frete, embalagem", "—", '<span class="mp-free">✓</span>'),
        ("Histórico e presets próprios", "—", '<span class="mp-free">✓</span>'),
    ],
    pricing_note="O Margin Pro é grátis com anúncios. O Pro é uma compra única: sem anúncios, comparação completa de marketplaces, backup e restauração do histórico. As alíquotas e taxas são aproximadas; confira as condições do seu marketplace.",
    shots_h2="Margin Pro no seu celular",
    shot_captions=[("chart", "Gráfico do ponto de equilíbrio"), ("history", "Histórico de cálculos"), ("settings", "Idioma, país dos impostos e Pro")],
    faq_h2="Perguntas frequentes",
    faq=[
        faq("Qual é a diferença entre margem e markup?", "A <strong>margem</strong> é o lucro como parte do preço de venda: lucro ÷ preço. O <strong>markup</strong> é o lucro como parte do custo: lucro ÷ custo. Comprar por 80 e vender por 100 dá margem de 20 %, mas markup de 25 %. A margem é sempre menor que 100 %; o markup pode ter qualquer tamanho."),
        faq("Como calcular o preço de venda pelo markup?", "Multiplique o custo por (1 + markup). Custo 70 e markup de 50 %: 70 × 1,5 = 105. Para uma margem desejada, divida o custo por (1 − margem): 70 ÷ 0,7 = 100 para 30 % de margem. Na calculadora acima, digite o custo e o markup ou a margem e o preço aparece na hora."),
        faq("A margem é calculada com ou sem imposto?", "Sem o imposto sobre a venda, que vai para o governo. Escolha «Incluso no preço» se o seu preço já tem o imposto, ou «Por fora» se ele é somado na cobrança."),
        faq("Qual é o desconto máximo sem prejuízo?", "É o desconto em que o lucro chega a zero. Sem taxas e impostos ele é igual à sua margem: com 20 % de margem você pode dar até 20 % de desconto. Com taxas e impostos ele é menor, e o app Margin Pro mostra o número exato."),
        faq("O Margin Pro calcula as taxas do Mercado Livre e da Shopee?", "Sim. O app tem presets do Mercado Livre, Shopee, Amazon, eBay, Etsy e marketplaces locais de muitos países, com a tarifa fixa por pedido. Você também pode digitar sua própria taxa."),
        faq("É grátis?", "A calculadora online é grátis e sem cadastro. O app Margin Pro é grátis com anúncios; o Pro é uma compra única que remove os anúncios e acrescenta a comparação de marketplaces e o backup do histórico."),
    ],
    bottom_h2="Calcule seu lucro real, com as taxas",
    bottom_text="Instale o Margin Pro e veja o que sobra depois das taxas do Mercado Livre, Shopee ou Amazon, do frete e dos impostos, antes de definir o preço ou dar um desconto.",
    bottom_btn="Baixar grátis no Google Play",
    built_by="Criado por Maksym Fomichov", support="Suporte",
    sticky_sub="Calculadora de margem com taxas", sticky_btn="Instalar grátis",
)

DE = dict(
    hreflang="de", short="DE", lang_name="Deutsch", lang_label="Sprache", og_locale="de_DE", play_hl="de",
    home="de", privacy="privacy-policy-en.html", privacy_label="Datenschutz", shots="de",
    title="Margenrechner online — Marge, Aufschlag & Verkaufspreis | Margin Pro",
    description="Kostenloser Margenrechner: 2 von 5 Werten eingeben (Einkaufspreis, Verkaufspreis, Marge, Aufschlag, Gewinn), der Rest wird berechnet, mit MwSt. inklusive oder zuzüglich. Gebühren für Amazon, eBay, Etsy in der App.",
    og_title="Margenrechner & Aufschlagsrechner kostenlos — Margin Pro",
    crumb="Margin Pro: Margenrechner",
    webapp_name="Margenrechner und Aufschlagsrechner online",
    webapp_desc="Gib zwei beliebige Werte aus Einkaufspreis, Verkaufspreis, Marge, Aufschlag oder Gewinn ein; der Rechner ermittelt den Rest, mit MwSt. inklusive oder zuzüglich, und zeigt den maximalen Rabatt ohne Verlust.",
    app_desc="Margin Pro ist ein Margen- und Aufschlagsrechner für Händler: 2 von 5 Werten, Gebühren für Amazon.de, eBay, Etsy und Kaufland, MwSt. und Steuern für über 60 Länder, Rabatttabelle, Break-even-Diagramm und Marktplatzvergleich.",
    all_apps="Alle Apps", install="Bei Google Play installieren",
    badge="Kostenloser Online-Rechner + Android-App",
    h1="Margenrechner:", h1_accent="Preis, Marge und Aufschlag aus 2 Zahlen.",
    lead="Du kennst den Einkaufspreis und willst 30 % Marge? Du kennst Verkaufspreis und Aufschlag? Gib zwei Werte ein und sieh den Rest, mit MwSt. inklusive oder zuzüglich. Gebühren von Amazon, eBay, Etsy oder Kaufland und Steuern rechnet die kostenlose App Margin Pro mit.",
    hero_calc_btn="Online berechnen ↓", hero_app_btn="App holen",
    pills=["Ohne Anmeldung", "MwSt. inklusive oder zuzüglich", "Gleiche Formeln wie in der App"],
    hero_img_alt="Margin Pro App: Rechner für Gewinn, Marge und Aufschlag",
    calc_h2="Margenrechner und Aufschlagsrechner",
    calc_sub="Fülle zwei beliebige Felder aus: Einkaufspreis, Verkaufspreis, Marge, Aufschlag oder Gewinn. Die anderen drei werden sofort berechnet. Marge und Aufschlag beziehen sich auf den Nettopreis ohne MwSt.",
    noscript="Aktiviere JavaScript, um den Rechner zu nutzen, oder installiere die kostenlose App Margin Pro.",
    calc_cta_text="Du verkaufst auf Amazon, eBay, Etsy oder Kaufland? Die App zieht Marktplatzgebühren, Versand und Steuern ab und zeigt, was wirklich bleibt.",
    calc_cta_btn="Mit Gebühren in der App rechnen",
    formulas_h2="Marge und Aufschlag: Formeln und Beispiele",
    formulas_intro="Beide zeigen den Gewinn in Prozent, aber mit einer anderen Basis. Sie zu verwechseln ist der häufigste Kalkulationsfehler.",
    formulas_body="""        <h3>Formeln</h3>
        <code class="mp-formula">Gewinn = Verkaufspreis − Einkaufspreis</code>
        <code class="mp-formula">Marge (Handelsspanne) = Gewinn ÷ Verkaufspreis × 100 %</code>
        <code class="mp-formula">Aufschlag (Kalkulationszuschlag) = Gewinn ÷ Einkaufspreis × 100 %</code>
        <h3>Beispiel</h3>
        <p>Du kaufst eine Ware für <strong>80 €</strong> ein und verkaufst sie für <strong>100 €</strong> netto. Der Gewinn beträgt 20 €. Die Marge ist 20 ÷ 100 = <strong>20 %</strong>, der Aufschlag 20 ÷ 80 = <strong>25 %</strong>. Derselbe Verkauf, zwei verschiedene Prozentwerte.</p>
        <h3>Verkaufspreis aus Einkaufspreis und Wunschmarge</h3>
        <code class="mp-formula">Verkaufspreis = Einkaufspreis ÷ (1 − Marge)</code>
        <p>Für 30 % Marge bei 70 € Einkaufspreis: 70 ÷ 0,7 = <strong>100 €</strong>. Wer nur 30 % auf den Einkaufspreis aufschlägt (70 × 1,3 = 91 €), hat nur 23 % Marge.</p>
        <h3>Aufschlag → Marge</h3>
        <table class="mp-table"><thead><tr><th>Aufschlag</th><th>Kalkulationsfaktor</th><th>Marge</th></tr></thead><tbody>
          <tr><td>25 %</td><td>1,25</td><td>20 %</td></tr><tr><td>33,3 %</td><td>1,33</td><td>25 %</td></tr><tr><td>50 %</td><td>1,5</td><td>33,3 %</td></tr>
          <tr><td>100 %</td><td>2</td><td>50 %</td></tr><tr><td>200 %</td><td>3</td><td>66,7 %</td></tr></tbody></table>
        <h3>Mehrwertsteuer</h3>
        <p>Marge und Aufschlag werden vom Nettopreis berechnet, denn die MwSt. ist nicht dein Geld. Ein Bruttopreis von 119 € mit 19 % MwSt. bringt dir 119 ÷ 1,19 = 100 € netto.</p>""",
    features_kicker="In der App Margin Pro",
    features_h2="Was die kostenlose App dazu bringt",
    features_intro="Der Online-Rechner deckt die Grundlagen ab. Margin Pro für Android rechnet alles zwischen der Zahlung des Kunden und deinem Gewinn.",
    features=[
        dict(icon="🏪", title="Marktplatzgebühren eingebaut", text="Amazon.de, eBay.de, Etsy und Kaufland mit lokalen Gebühren in Euro, dazu Marktplätze vieler weiterer Länder. Fixgebühr pro Bestellung und MwSt. auf Gebühren für Kleinunternehmer inklusive."),
        dict(icon="🧾", title="MwSt. und Steuern für über 60 Länder", text="Dein Land wird automatisch erkannt. MwSt. 19 % oder 7 %, inklusive oder zuzüglich, Kleinunternehmerregelung, Steuer auf Umsatz oder Gewinn, detaillierte Regeln für 11 Länder."),
        dict(icon="🏷️", title="Rabatttabelle und Break-even-Diagramm", text="Jeder Rabatt von 0 bis 100 % mit Preis, Gewinn und Marge. Das Diagramm zeigt, wo der Gewinn auf null fällt. Wähle einen Rabatt und übernimm ihn als neuen Preis."),
        dict(icon="⚖️", title="Marktplätze vergleichen", text="Neu in 3.3: Der Tab „Märkte“ zeigt den Gewinn desselben Produkts auf jedem Marktplatz nebeneinander. Voller Vergleich in Pro oder 24 Stunden gratis nach einem kurzen Video."),
        dict(icon="📦", title="Stückzahl, Versand, eigene Vorlagen", text="Menge, Versand und Verpackung pro Bestellung, mit dem Gewinn der ganzen Lieferung in einer Zeile. Bis zu 20 eigene Vorlagen für Gebühren und Steuern."),
        dict(icon="📑", title="Verlauf, 15 Sprachen, Dark Mode", text="Jede Berechnung wird gespeichert und ist durchsuchbar. Pro sichert den Verlauf in einer Datei und stellt ihn auf einem neuen Handy wieder her."),
    ],
    compare_h2="Online-Rechner oder App?",
    compare_head=["Hier online", "App Margin Pro"],
    compare_rows=[
        ("2 beliebige von 5 Werten", '<span class="mp-free">✓</span>', '<span class="mp-free">✓</span>'),
        ("MwSt. inklusive oder zuzüglich", '<span class="mp-free">✓</span>', '<span class="mp-free">✓</span>'),
        ("Gebühren von Amazon, eBay, Etsy, Kaufland", "—", '<span class="mp-free">✓</span>'),
        ("Steuer auf Umsatz oder Gewinn, 60+ Länder", "—", '<span class="mp-free">✓</span>'),
        ("Rabatte", "4 Stufen", "0–100 % + Diagramm"),
        ("Marktplätze vergleichen", "—", '<span class="mp-pro">Pro</span> oder 24 h gratis'),
        ("Menge, Versand, Verpackung", "—", '<span class="mp-free">✓</span>'),
        ("Verlauf und eigene Vorlagen", "—", '<span class="mp-free">✓</span>'),
    ],
    pricing_note="Margin Pro ist kostenlos mit Werbung. Pro ist ein Einmalkauf: keine Werbung, voller Marktplatzvergleich, Sicherung und Wiederherstellung des Verlaufs. Steuer- und Gebührensätze sind Richtwerte; prüfe die Bedingungen deines Marktplatzes.",
    shots_h2="Margin Pro auf dem Handy",
    shot_captions=[("chart", "Break-even-Diagramm"), ("history", "Verlauf der Berechnungen"), ("settings", "Sprache, Steuerland und Pro")],
    faq_h2="Häufige Fragen",
    faq=[
        faq("Was ist der Unterschied zwischen Marge und Aufschlag?", "Die <strong>Marge</strong> (Handelsspanne) ist der Gewinn im Verhältnis zum Verkaufspreis: Gewinn ÷ Verkaufspreis. Der <strong>Aufschlag</strong> (Kalkulationszuschlag) ist der Gewinn im Verhältnis zum Einkaufspreis: Gewinn ÷ Einkaufspreis. Einkauf 80 €, Verkauf 100 €: 20 % Marge, aber 25 % Aufschlag. Die Marge liegt immer unter 100 %, der Aufschlag kann beliebig hoch sein."),
        faq("Wie berechne ich den Verkaufspreis aus Einkaufspreis und Marge?", "Teile den Einkaufspreis durch (1 − Marge). Bei 70 € Einkaufspreis und 30 % Marge: 70 ÷ 0,7 = 100 €. Im Rechner oben Einkaufspreis und Marge eingeben, der Verkaufspreis erscheint sofort."),
        faq("Wird die Marge mit oder ohne MwSt. berechnet?", "Ohne MwSt., also vom Nettopreis. Die MwSt. führst du ans Finanzamt ab. Wähle „Im Preis enthalten“, wenn dein Preis brutto ist, oder „Zuzüglich“, wenn die MwSt. noch dazukommt."),
        faq("Wie hoch darf der Rabatt ohne Verlust sein?", "So hoch, bis der Gewinn auf null fällt. Ohne Gebühren und Steuern entspricht er der Marge: Bei 20 % Marge sind bis zu 20 % Rabatt möglich. Mit Marktplatzgebühren und Steuern ist er niedriger, und die App Margin Pro zeigt den genauen Wert."),
        faq("Rechnet Margin Pro Gebühren von Amazon, eBay und Etsy mit?", "Ja. Die App hat Vorlagen für Amazon.de, eBay.de, Etsy, Kaufland und Marktplätze vieler Länder, mit Fixgebühr pro Bestellung und MwSt. auf Gebühren für Verkäufer ohne USt-ID. Eigene Gebühren lassen sich auch eingeben."),
        faq("Ist das kostenlos?", "Der Online-Rechner ist kostenlos und ohne Anmeldung. Die App Margin Pro ist kostenlos mit Werbung; Pro ist ein Einmalkauf ohne Werbung, mit Marktplatzvergleich und Sicherung des Verlaufs."),
    ],
    bottom_h2="Rechne deinen echten Gewinn, mit Gebühren",
    bottom_text="Installiere Margin Pro und sieh, was nach Gebühren von Amazon, eBay oder Etsy, Versand und Steuern bleibt, bevor du den Preis festlegst oder Rabatt gibst.",
    bottom_btn="Kostenlos bei Google Play laden",
    built_by="Entwickelt von Maksym Fomichov", support="Support",
    sticky_sub="Margenrechner mit Gebühren", sticky_btn="Gratis installieren",
)

FR = dict(
    hreflang="fr", short="FR", lang_name="Français", lang_label="Langue", og_locale="fr_FR", play_hl="fr",
    home="fr", privacy="privacy-policy-en.html", privacy_label="Confidentialité", shots="fr",
    title="Calcul de marge en ligne : taux de marge et taux de marque | Margin Pro",
    description="Calculateur de marge gratuit : saisissez 2 valeurs sur 5 (coût, prix de vente, taux de marque, taux de marge, bénéfice) et obtenez le reste, en HT ou TTC. Frais Etsy, Amazon, eBay, Cdiscount dans l'appli.",
    og_title="Calculateur de marge et de taux de marque gratuit — Margin Pro",
    crumb="Margin Pro : calcul de marge",
    webapp_name="Calculateur de marge, taux de marge et taux de marque en ligne",
    webapp_desc="Saisissez deux valeurs parmi coût d'achat, prix de vente, taux de marque, taux de marge ou bénéfice ; le calculateur trouve le reste, en HT ou TTC, et affiche la remise maximale sans perte.",
    app_desc="Margin Pro est un calculateur de marge pour les vendeurs : 2 valeurs sur 5, frais Etsy, Amazon, eBay et Cdiscount, TVA et impôts pour plus de 60 pays, tableau des remises, graphique du seuil de rentabilité et comparaison des plateformes.",
    all_apps="Toutes les applis", install="Installer sur Google Play",
    badge="Calculateur en ligne gratuit + appli Android",
    h1="Calcul de marge :", h1_accent="prix, taux de marge et taux de marque avec 2 chiffres.",
    lead="Vous connaissez le coût d'achat et visez 30 % de taux de marque ? Vous connaissez le prix et le taux de marge ? Saisissez deux valeurs et voyez le reste, en HT ou TTC. Pour les frais Etsy, Amazon, eBay ou Cdiscount et les impôts, utilisez l'appli gratuite Margin Pro.",
    hero_calc_btn="Calculer en ligne ↓", hero_app_btn="Télécharger l'appli",
    pills=["Sans inscription", "Prix HT ou TTC", "Mêmes formules que l'appli"],
    hero_img_alt="Appli Margin Pro : calculateur de bénéfice, de marge et de majoration",
    calc_h2="Calculateur de marge : taux de marge et taux de marque",
    calc_sub="Remplissez deux champs au choix : coût d'achat, prix de vente, taux de marque, taux de marge ou bénéfice. Les trois autres sont calculés instantanément. Les taux se calculent sur le prix HT.",
    noscript="Activez JavaScript pour utiliser le calculateur ou installez l'appli gratuite Margin Pro.",
    calc_cta_text="Vous vendez sur Etsy, Amazon, eBay ou Cdiscount ? L'appli déduit les frais de la plateforme, la livraison et les impôts et montre ce qui vous reste vraiment.",
    calc_cta_btn="Calculer avec les frais dans l'appli",
    formulas_h2="Taux de marge et taux de marque : formules et exemples",
    formulas_intro="Les deux expriment la marge en pourcentage, mais pas sur la même base. Les confondre est l'erreur de prix la plus fréquente.",
    formulas_body="""        <h3>Formules</h3>
        <code class="mp-formula">Marge = Prix de vente HT − Coût d'achat HT</code>
        <code class="mp-formula">Taux de marque = Marge ÷ Prix de vente HT × 100 %</code>
        <code class="mp-formula">Taux de marge = Marge ÷ Coût d'achat HT × 100 %</code>
        <code class="mp-formula">Coefficient multiplicateur = Prix de vente HT ÷ Coût d'achat HT</code>
        <h3>Exemple</h3>
        <p>Vous achetez un article <strong>80 €</strong> HT et le vendez <strong>100 €</strong> HT. La marge est de 20 €. Le taux de marque est 20 ÷ 100 = <strong>20 %</strong>, le taux de marge 20 ÷ 80 = <strong>25 %</strong>, le coefficient 1,25. Même vente, deux pourcentages différents.</p>
        <p>Dans l'appli Margin Pro, le taux de marque s'appelle « Marge » et le taux de marge « Majoration ».</p>
        <h3>Prix de vente à partir du coût et du taux de marque visé</h3>
        <code class="mp-formula">Prix de vente HT = Coût d'achat HT ÷ (1 − Taux de marque)</code>
        <p>Pour un taux de marque de 30 % sur un coût de 70 € : 70 ÷ 0,7 = <strong>100 €</strong>. Ajouter simplement 30 % au coût (70 × 1,3 = 91 €) ne donne qu'un taux de marque de 23 %.</p>
        <h3>Correspondance</h3>
        <table class="mp-table"><thead><tr><th>Taux de marge</th><th>Coefficient</th><th>Taux de marque</th></tr></thead><tbody>
          <tr><td>25 %</td><td>1,25</td><td>20 %</td></tr><tr><td>33,3 %</td><td>1,33</td><td>25 %</td></tr><tr><td>50 %</td><td>1,5</td><td>33,3 %</td></tr>
          <tr><td>100 %</td><td>2</td><td>50 %</td></tr><tr><td>200 %</td><td>3</td><td>66,7 %</td></tr></tbody></table>
        <h3>TVA</h3>
        <p>Les taux se calculent toujours sur les montants HT, car la TVA n'est pas à vous. Un prix de 120 € TTC avec 20 % de TVA vous rapporte 120 ÷ 1,2 = 100 € HT.</p>""",
    features_kicker="Dans l'appli Margin Pro",
    features_h2="Ce que l'appli gratuite ajoute",
    features_intro="Le calculateur en ligne couvre l'essentiel. Margin Pro pour Android calcule tout ce qui se passe entre le paiement du client et votre poche.",
    features=[
        dict(icon="🏪", title="Frais des plateformes intégrés", text="Cdiscount, Amazon, eBay et Etsy avec des frais locaux en euros, plus les plateformes de nombreux autres pays. Frais fixes par commande et TVA sur les frais pour les vendeurs non assujettis compris."),
        dict(icon="🧾", title="TVA et impôts pour plus de 60 pays", text="Votre pays est détecté automatiquement. Prix TTC ou HT, micro-entreprise, impôt sur le chiffre d'affaires ou sur le bénéfice, régimes détaillés pour 11 pays."),
        dict(icon="🏷️", title="Tableau des remises et graphique", text="Chaque remise de 0 à 100 % avec prix, bénéfice et marge. Le graphique montre où le bénéfice tombe à zéro. Choisissez une remise et appliquez-la comme nouveau prix."),
        dict(icon="⚖️", title="Comparer les plateformes", text="Nouveau dans la 3.3 : l'onglet « Plateformes » affiche côte à côte le bénéfice du même produit sur chaque plateforme. Comparaison complète dans Pro ou gratuite 24 heures après une courte vidéo."),
        dict(icon="📦", title="Lots, livraison et vos modèles", text="Quantité, livraison et emballage par commande, avec le bénéfice du lot entier sur une ligne. Enregistrez jusqu'à 20 modèles de frais et d'impôts."),
        dict(icon="📑", title="Historique, 15 langues, thème sombre", text="Chaque calcul est enregistré et consultable par recherche. Pro sauvegarde l'historique dans un fichier et le restaure sur un nouveau téléphone."),
    ],
    compare_h2="Calculateur en ligne ou appli ?",
    compare_head=["Ici en ligne", "Appli Margin Pro"],
    compare_rows=[
        ("2 valeurs sur 5 au choix", '<span class="mp-free">✓</span>', '<span class="mp-free">✓</span>'),
        ("Prix HT ou TTC", '<span class="mp-free">✓</span>', '<span class="mp-free">✓</span>'),
        ("Frais Etsy, Amazon, eBay, Cdiscount", "—", '<span class="mp-free">✓</span>'),
        ("Impôt sur le CA ou le bénéfice, 60+ pays", "—", '<span class="mp-free">✓</span>'),
        ("Remises", "4 paliers", "0–100 % + graphique"),
        ("Comparer les plateformes", "—", '<span class="mp-pro">Pro</span> ou 24 h gratuites'),
        ("Quantité, livraison, emballage", "—", '<span class="mp-free">✓</span>'),
        ("Historique et modèles personnels", "—", '<span class="mp-free">✓</span>'),
    ],
    pricing_note="Margin Pro est gratuit avec publicité. Pro est un achat unique : sans publicité, comparaison complète des plateformes, sauvegarde et restauration de l'historique. Les taux de taxes et de frais sont indicatifs ; vérifiez les conditions de votre plateforme.",
    shots_h2="Margin Pro sur votre téléphone",
    shot_captions=[("chart", "Graphique du seuil de rentabilité"), ("history", "Historique des calculs"), ("settings", "Langue, pays fiscal et Pro")],
    faq_h2="Questions fréquentes",
    faq=[
        faq("Quelle est la différence entre taux de marge et taux de marque ?", "Le <strong>taux de marque</strong> rapporte la marge au prix de vente HT : marge ÷ prix de vente. Le <strong>taux de marge</strong> rapporte la marge au coût d'achat HT : marge ÷ coût d'achat. Acheter 80 € et vendre 100 € donne un taux de marque de 20 % et un taux de marge de 25 %. Le taux de marque est toujours inférieur à 100 %."),
        faq("Comment calculer un prix de vente à partir du coût et de la marge ?", "Avec un taux de marque visé, divisez le coût par (1 − taux de marque) : 70 ÷ 0,7 = 100 € pour 30 %. Avec un taux de marge, multipliez le coût par (1 + taux de marge) ou par le coefficient : 70 × 1,5 = 105 €. Dans le calculateur ci-dessus, saisissez le coût et l'un des taux, et le prix s'affiche aussitôt."),
        faq("Le taux de marge se calcule-t-il en HT ou en TTC ?", "En HT. La TVA est reversée à l'État, donc les taux se calculent sur les montants hors taxes. Choisissez « Prix TTC » si votre prix inclut la TVA, ou « Prix HT » si la TVA s'ajoute à la vente."),
        faq("Quelle est la remise maximale sans perte ?", "C'est la remise à laquelle le bénéfice tombe à zéro. Sans frais ni impôts, elle est égale au taux de marque : avec 20 % de taux de marque, vous pouvez accorder jusqu'à 20 % de remise. Avec les frais de plateforme et les impôts, elle est plus faible, et l'appli Margin Pro affiche le chiffre exact."),
        faq("Margin Pro compte-t-il les frais Etsy, Amazon, eBay et Cdiscount ?", "Oui. L'appli contient des modèles pour Cdiscount, Amazon, eBay, Etsy et les plateformes de nombreux pays, avec les frais fixes par commande et la TVA sur les frais pour les vendeurs non assujettis. Vous pouvez aussi saisir vos propres frais."),
        faq("Est-ce gratuit ?", "Le calculateur en ligne est gratuit et sans inscription. L'appli Margin Pro est gratuite avec publicité ; Pro est un achat unique qui retire la publicité et ajoute la comparaison des plateformes et la sauvegarde de l'historique."),
    ],
    bottom_h2="Calculez votre vrai bénéfice, frais compris",
    bottom_text="Installez Margin Pro et voyez ce qui reste après les frais Etsy, Amazon, eBay ou Cdiscount, la livraison et les impôts, avant de fixer le prix ou d'accorder une remise.",
    bottom_btn="Télécharger gratuitement sur Google Play",
    built_by="Créé par Maksym Fomichov", support="Support",
    sticky_sub="Calcul de marge avec frais", sticky_btn="Installer",
)

LANGS = {"en": EN, "uk": UK, "es": ES, "pt": PT, "de": DE, "fr": FR}
