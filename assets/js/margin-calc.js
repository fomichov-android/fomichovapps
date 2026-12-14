/**
 * Online margin calculator for the Margin Pro pages (EN / UK / ES / PT / DE / FR).
 * Same math as the Android app (PricingSolver) without marketplace fees and income taxes:
 *  - any 2 of 5 values: cost, selling price, margin, markup, profit;
 *  - at most two fields are "pinned"; typing into a third one replaces the oldest (CalculatorInput);
 *  - VAT: none, included in the price, or added on top. Margin, markup and profit are
 *    counted from the price without VAT (R = price / (1 + VAT) when VAT is included);
 *  - margin = profit / R, markup = profit / cost, max discount without loss = 1 - cost / R
 *    (discount from the price the customer pays).
 * The pure solver is exported as window.MarginCalc.solve for tests.
 */
(function () {
  "use strict";

  var FIELDS = ["cost", "price", "margin", "markup", "profit"];
  var PERCENT = { margin: true, markup: true };
  var DISCOUNTS = [5, 10, 20, 30];

  var I18N = {
    en: {
      locale: "en-US", vatDefault: "20",
      fields: { cost: "Cost", price: "Selling price", margin: "Margin", markup: "Markup", profit: "Profit" },
      hints: { cost: "you pay per unit", price: "you sell it for", margin: "% of price", markup: "% on cost", profit: "money per unit" },
      vat: "VAT / sales tax", vatNone: "No VAT", vatIncluded: "Included in price", vatOnTop: "Added on top", vatRate: "Rate, %",
      hintTwo: "Enter any two values — the rest is calculated instantly.",
      hintOne: "Enter one more value.",
      entered: "entered", calculated: "calculated", clear: "Clear",
      profitUnit: "Profit per unit", lossUnit: "Loss per unit",
      statMargin: "Margin", statMarkup: "Markup", statDiscount: "Max discount without loss",
      noDiscount: "already at a loss",
      rowCost: "Cost", rowNet: "Price without VAT", rowVat: "VAT", rowCustomer: "Customer pays",
      discTitle: "What if you give a discount?",
      discCols: ["Discount", "New price", "Profit", "Margin"],
      discNote: "The app shows the full table from 0 to 100%, a break-even chart and the profit after marketplace fees and taxes.",
      mkTitle: "Marketplace fees",
      fee: "Fee, %",
      fixed: "Fixed fee / order",
      ship: "Your shipping / order",
      feeVatNote: "Not VAT-registered: {m} adds {v} % VAT to its fees, included below.",
      rowFee: "Marketplace fee",
      rowFeeVat: "VAT on fees",
      rowFixed: "Fixed fee",
      rowShip: "Shipping",
      discNoteMarket: "Profit in the table already has {m} fees taken off. The app adds income taxes, every discount from 0 to 100% and a comparison with other marketplaces.",
      errors: {
        need: "Margin and markup alone aren't enough — add the cost or the price.",
        margin100: "Margin must be below 100% when you know the cost.",
        markupLow: "Markup must be above 0% to get a profit.",
        negCost: "With these values the cost would be negative.",
        badPrice: "With these values the price would be zero or negative.",
        fees: "The fees take the whole price. Lower the fee or raise the price.",
        unreachable: "This margin can't be reached with these fees.",
        invalid: "Check the entered values."
      }
    },
    uk: {
      locale: "uk-UA", vatDefault: "20",
      fields: { cost: "Собівартість", price: "Ціна продажу", margin: "Маржа", markup: "Націнка", profit: "Прибуток" },
      hints: { cost: "закупівля за 1 шт", price: "за скільки продаєте", margin: "% від ціни", markup: "% до собівартості", profit: "гроші з 1 шт" },
      vat: "ПДВ", vatNone: "Без ПДВ", vatIncluded: "Включено в ціну", vatOnTop: "Зверху", vatRate: "Ставка, %",
      hintTwo: "Введіть будь-які два значення — решта порахується одразу.",
      hintOne: "Введіть ще одне значення.",
      entered: "введено", calculated: "пораховано", clear: "Очистити",
      profitUnit: "Прибуток з 1 шт", lossUnit: "Збиток з 1 шт",
      statMargin: "Маржа", statMarkup: "Націнка", statDiscount: "Найбільша знижка без збитку",
      noDiscount: "вже збиток",
      rowCost: "Собівартість", rowNet: "Ціна без ПДВ", rowVat: "ПДВ", rowCustomer: "Платить покупець",
      discTitle: "А якщо дати знижку?",
      discCols: ["Знижка", "Нова ціна", "Прибуток", "Маржа"],
      discNote: "У застосунку — повна таблиця знижок від 0 до 100 %, графік беззбитковості та прибуток після комісій майданчиків і податків.",
      mkTitle: "Комісії майданчика",
      fee: "Комісія, %",
      fixed: "Фікс. за замовлення",
      ship: "Ваша доставка",
      feeVatNote: "Без ПДВ: {m} додає {v} % ПДВ до своїх комісій, це враховано нижче.",
      rowFee: "Комісія майданчика",
      rowFeeVat: "ПДВ на комісію",
      rowFixed: "Фіксована комісія",
      rowShip: "Доставка",
      discNoteMarket: "Прибуток у таблиці вже без комісій {m}. Застосунок додає податки ФОП, усі знижки від 0 до 100 % і порівняння з іншими майданчиками.",
      errors: {
        need: "Самих маржі й націнки замало — додайте собівартість або ціну.",
        margin100: "Коли відома собівартість, маржа має бути меншою за 100 %.",
        markupLow: "Щоб був прибуток, націнка має бути більшою за 0 %.",
        negCost: "З такими значеннями собівартість виходить від'ємною.",
        badPrice: "З такими значеннями ціна виходить нульовою або від'ємною.",
        fees: "Комісії забирають усю ціну. Зменште комісію або підніміть ціну.",
        unreachable: "З такими комісіями цієї маржі не досягти.",
        invalid: "Перевірте введені значення."
      }
    },
    es: {
      locale: "es-MX", vatDefault: "16",
      fields: { cost: "Costo", price: "Precio de venta", margin: "Margen", markup: "Markup", profit: "Ganancia" },
      hints: { cost: "pagas por unidad", price: "a cuánto vendes", margin: "% del precio", markup: "% sobre costo", profit: "dinero por unidad" },
      vat: "IVA", vatNone: "Sin IVA", vatIncluded: "Incluido en el precio", vatOnTop: "Aparte", vatRate: "Tasa, %",
      hintTwo: "Ingresa dos valores cualesquiera: el resto se calcula al instante.",
      hintOne: "Ingresa un valor más.",
      entered: "ingresado", calculated: "calculado", clear: "Borrar",
      profitUnit: "Ganancia por unidad", lossUnit: "Pérdida por unidad",
      statMargin: "Margen", statMarkup: "Markup", statDiscount: "Descuento máx. sin pérdida",
      noDiscount: "ya hay pérdida",
      rowCost: "Costo", rowNet: "Precio sin IVA", rowVat: "IVA", rowCustomer: "Paga el cliente",
      discTitle: "¿Y si haces un descuento?",
      discCols: ["Descuento", "Nuevo precio", "Ganancia", "Margen"],
      discNote: "La app muestra la tabla completa del 0 al 100 %, un gráfico del punto de equilibrio y la ganancia después de comisiones de marketplaces e impuestos.",
      mkTitle: "Comisiones del marketplace",
      fee: "Comisión, %",
      fixed: "Cargo fijo / venta",
      ship: "Tu envío / venta",
      feeVatNote: "Sin registro de IVA: {m} suma {v} % de IVA a sus comisiones, ya incluido abajo.",
      rowFee: "Comisión",
      rowFeeVat: "IVA sobre comisiones",
      rowFixed: "Cargo fijo",
      rowShip: "Envío",
      discNoteMarket: "La ganancia de la tabla ya descuenta las comisiones de {m}. La app suma impuestos, todos los descuentos de 0 a 100 % y la comparación con otros marketplaces.",
      errors: {
        need: "Margen y markup no bastan: agrega el costo o el precio.",
        margin100: "Si conoces el costo, el margen debe ser menor que 100 %.",
        markupLow: "Para tener ganancia, el markup debe ser mayor que 0 %.",
        negCost: "Con estos valores el costo sería negativo.",
        badPrice: "Con estos valores el precio sería cero o negativo.",
        fees: "Las comisiones se llevan todo el precio. Baja la comisión o sube el precio.",
        unreachable: "Con estas comisiones no se alcanza ese margen.",
        invalid: "Revisa los valores ingresados."
      }
    },
    pt: {
      locale: "pt-BR", vatDefault: "0",
      fields: { cost: "Custo", price: "Preço de venda", margin: "Margem", markup: "Markup", profit: "Lucro" },
      hints: { cost: "custo por unidade", price: "por quanto vende", margin: "% do preço", markup: "% sobre custo", profit: "dinheiro por unidade" },
      vat: "Imposto sobre a venda (IVA)", vatNone: "Sem imposto", vatIncluded: "Incluso no preço", vatOnTop: "Por fora", vatRate: "Alíquota, %",
      hintTwo: "Digite dois valores quaisquer — o resto é calculado na hora.",
      hintOne: "Digite mais um valor.",
      entered: "digitado", calculated: "calculado", clear: "Limpar",
      profitUnit: "Lucro por unidade", lossUnit: "Prejuízo por unidade",
      statMargin: "Margem", statMarkup: "Markup", statDiscount: "Desconto máx. sem prejuízo",
      noDiscount: "já há prejuízo",
      rowCost: "Custo", rowNet: "Preço sem imposto", rowVat: "Imposto", rowCustomer: "O cliente paga",
      discTitle: "E se você der um desconto?",
      discCols: ["Desconto", "Novo preço", "Lucro", "Margem"],
      discNote: "O app mostra a tabela completa de 0 a 100 %, o gráfico do ponto de equilíbrio e o lucro depois das taxas dos marketplaces e dos impostos.",
      mkTitle: "Taxas do marketplace",
      fee: "Comissão, %",
      fixed: "Tarifa fixa / venda",
      ship: "Seu frete / venda",
      feeVatNote: "Sem registro de IVA: {m} cobra {v} % de IVA sobre as taxas, já incluído abaixo.",
      rowFee: "Comissão",
      rowFeeVat: "Imposto sobre taxas",
      rowFixed: "Tarifa fixa",
      rowShip: "Frete",
      discNoteMarket: "O lucro da tabela já desconta as taxas do {m}. O app soma impostos, todos os descontos de 0 a 100 % e a comparação com outros marketplaces.",
      errors: {
        need: "Só margem e markup não bastam — adicione o custo ou o preço.",
        margin100: "Quando o custo é conhecido, a margem precisa ser menor que 100 %.",
        markupLow: "Para ter lucro, o markup precisa ser maior que 0 %.",
        negCost: "Com esses valores o custo seria negativo.",
        badPrice: "Com esses valores o preço seria zero ou negativo.",
        fees: "As taxas levam o preço inteiro. Diminua a comissão ou aumente o preço.",
        unreachable: "Com essas taxas não dá para chegar a essa margem.",
        invalid: "Confira os valores digitados."
      }
    },
    de: {
      locale: "de-DE", vatDefault: "19",
      fields: { cost: "Einkaufspreis", price: "Verkaufspreis", margin: "Marge", markup: "Aufschlag", profit: "Gewinn" },
      hints: { cost: "Einkauf pro Stück", price: "wofür du verkaufst", margin: "% vom Preis", markup: "% auf Einkauf", profit: "Betrag pro Stück" },
      vat: "MwSt.", vatNone: "Ohne MwSt.", vatIncluded: "Im Preis enthalten", vatOnTop: "Zuzüglich", vatRate: "Satz, %",
      hintTwo: "Gib zwei beliebige Werte ein – der Rest wird sofort berechnet.",
      hintOne: "Gib noch einen Wert ein.",
      entered: "eingegeben", calculated: "berechnet", clear: "Löschen",
      profitUnit: "Gewinn pro Stück", lossUnit: "Verlust pro Stück",
      statMargin: "Marge", statMarkup: "Aufschlag", statDiscount: "Max. Rabatt ohne Verlust",
      noDiscount: "schon im Verlust",
      rowCost: "Einkaufspreis", rowNet: "Preis ohne MwSt.", rowVat: "MwSt.", rowCustomer: "Kunde zahlt",
      discTitle: "Und wenn du Rabatt gibst?",
      discCols: ["Rabatt", "Neuer Preis", "Gewinn", "Marge"],
      discNote: "Die App zeigt die ganze Rabatttabelle von 0 bis 100 %, ein Break-even-Diagramm und den Gewinn nach Marktplatzgebühren und Steuern.",
      mkTitle: "Marktplatzgebühren",
      fee: "Gebühr, %",
      fixed: "Fixgebühr / Bestellung",
      ship: "Dein Versand / Bestellung",
      feeVatNote: "Ohne USt-IdNr. (Kleinunternehmer): {m} berechnet {v} % MwSt. auf die Gebühren, unten eingerechnet.",
      rowFee: "Verkaufsgebühr",
      rowFeeVat: "MwSt. auf Gebühren",
      rowFixed: "Fixgebühr",
      rowShip: "Versand",
      discNoteMarket: "Der Gewinn in der Tabelle ist schon nach {m}-Gebühren. Die App rechnet Steuern, jeden Rabatt von 0 bis 100 % und den Vergleich mit anderen Marktplätzen.",
      errors: {
        need: "Marge und Aufschlag allein reichen nicht – gib Einkaufs- oder Verkaufspreis an.",
        margin100: "Mit bekanntem Einkaufspreis muss die Marge unter 100 % liegen.",
        markupLow: "Für einen Gewinn muss der Aufschlag über 0 % liegen.",
        negCost: "Mit diesen Werten wäre der Einkaufspreis negativ.",
        badPrice: "Mit diesen Werten wäre der Preis null oder negativ.",
        fees: "Die Gebühren fressen den ganzen Preis. Senke die Gebühr oder erhöhe den Preis.",
        unreachable: "Diese Marge ist mit diesen Gebühren nicht erreichbar.",
        invalid: "Prüfe die eingegebenen Werte."
      }
    },
    fr: {
      locale: "fr-FR", vatDefault: "20",
      fields: { cost: "Coût d'achat HT", price: "Prix de vente", margin: "Taux de marque", markup: "Taux de marge", profit: "Marge (bénéfice)" },
      hints: { cost: "coût par unité", price: "prix de vente", margin: "% du prix HT", markup: "% du coût", profit: "montant par unité" },
      vat: "TVA", vatNone: "Sans TVA", vatIncluded: "Prix TTC", vatOnTop: "Prix HT (TVA en sus)", vatRate: "Taux, %",
      hintTwo: "Saisissez deux valeurs au choix : le reste est calculé instantanément.",
      hintOne: "Saisissez encore une valeur.",
      entered: "saisi", calculated: "calculé", clear: "Effacer",
      profitUnit: "Bénéfice par unité", lossUnit: "Perte par unité",
      statMargin: "Taux de marque", statMarkup: "Taux de marge", statDiscount: "Remise max. sans perte",
      noDiscount: "déjà à perte",
      rowCost: "Coût d'achat HT", rowNet: "Prix HT", rowVat: "TVA", rowCustomer: "Le client paie (TTC)",
      discTitle: "Et si vous faites une remise ?",
      discCols: ["Remise", "Nouveau prix", "Bénéfice", "Taux de marque"],
      discNote: "L'application affiche le tableau complet de 0 à 100 %, un graphique du seuil de rentabilité et le bénéfice après frais des plateformes et impôts.",
      mkTitle: "Frais de la plateforme",
      fee: "Commission, %",
      fixed: "Frais fixes / commande",
      ship: "Votre envoi / commande",
      feeVatNote: "Sans numéro de TVA : {m} ajoute {v} % de TVA à ses frais, inclus ci-dessous.",
      rowFee: "Commission",
      rowFeeVat: "TVA sur les frais",
      rowFixed: "Frais fixes",
      rowShip: "Envoi",
      discNoteMarket: "Le bénéfice du tableau est déjà net des frais {m}. L'application ajoute les impôts, toutes les remises de 0 à 100 % et la comparaison avec d'autres plateformes.",
      errors: {
        need: "Le taux de marque et le taux de marge seuls ne suffisent pas : ajoutez le coût ou le prix.",
        margin100: "Avec un coût connu, le taux de marque doit être inférieur à 100 %.",
        markupLow: "Pour faire un bénéfice, le taux de marge doit être supérieur à 0 %.",
        negCost: "Avec ces valeurs, le coût serait négatif.",
        badPrice: "Avec ces valeurs, le prix serait nul ou négatif.",
        fees: "Les frais absorbent tout le prix. Baissez la commission ou augmentez le prix.",
        unreachable: "Ce taux de marque est impossible avec ces frais.",
        invalid: "Vérifiez les valeurs saisies."
      }
    },
    pl: {
      locale: "pl-PL", vatDefault: "23",
      fields: { cost: "Koszt zakupu", price: "Cena sprzedaży", margin: "Marża", markup: "Narzut", profit: "Zysk" },
      hints: { cost: "płacisz za sztukę", price: "sprzedajesz za", margin: "% od ceny", markup: "% od kosztu", profit: "kwota na sztuce" },
      vat: "VAT", vatNone: "Bez VAT", vatIncluded: "VAT w cenie", vatOnTop: "VAT doliczany", vatRate: "Stawka, %",
      hintTwo: "Wpisz dowolne dwie wartości, resztę policzymy od razu.",
      hintOne: "Wpisz jeszcze jedną wartość.",
      entered: "wpisane", calculated: "policzone", clear: "Wyczyść",
      profitUnit: "Zysk na sztuce", lossUnit: "Strata na sztuce",
      statMargin: "Marża", statMarkup: "Narzut", statDiscount: "Maks. rabat bez straty",
      noDiscount: "już strata",
      rowCost: "Koszt zakupu", rowNet: "Cena netto", rowVat: "VAT", rowCustomer: "Płaci klient",
      discTitle: "A jeśli dasz rabat?",
      discCols: ["Rabat", "Nowa cena", "Zysk", "Marża"],
      discNote: "Aplikacja pokazuje pełną tabelę rabatów od 0 do 100 %, wykres progu rentowności i zysk po prowizjach platform i podatkach.",
      mkTitle: "Prowizje platformy",
      fee: "Prowizja, %",
      fixed: "Opłata stała / zamówienie",
      ship: "Twoja wysyłka / zamówienie",
      feeVatNote: "Bez VAT: {m} dolicza {v} % VAT do prowizji, uwzględnione poniżej.",
      rowFee: "Prowizja",
      rowFeeVat: "VAT od prowizji",
      rowFixed: "Opłata stała",
      rowShip: "Wysyłka",
      discNoteMarket: "Zysk w tabeli jest już po prowizjach {m}. Aplikacja dolicza podatki, wszystkie rabaty od 0 do 100 % i porównanie z innymi platformami.",
      errors: {
        need: "Sama marża i narzut nie wystarczą: dodaj koszt albo cenę.",
        margin100: "Przy znanym koszcie marża musi być niższa niż 100 %.",
        markupLow: "Żeby był zysk, narzut musi być większy niż 0 %.",
        negCost: "Przy tych wartościach koszt wychodzi ujemny.",
        badPrice: "Przy tych wartościach cena wychodzi zerowa albo ujemna.",
        fees: "Prowizje zabierają całą cenę. Obniż prowizję albo podnieś cenę.",
        unreachable: "Z tymi prowizjami tej marży nie da się osiągnąć.",
        invalid: "Sprawdź wpisane wartości."
      }
    },
    tr: {
      "locale": "tr-TR",
      "vatDefault": "20",
      "fields": {
        "cost": "Maliyet",
        "price": "Satış fiyatı",
        "margin": "Kar marjı",
        "markup": "Kar oranı",
        "profit": "Kar"
      },
      "hints": {
        "cost": "birim başına ödediğiniz",
        "price": "sattığınız fiyat",
        "margin": "fiyatın %'si",
        "markup": "maliyet üzerine %",
        "profit": "birim başına kazanç"
      },
      "vat": "KDV",
      "vatNone": "KDV yok",
      "vatIncluded": "Fiyata dahil",
      "vatOnTop": "Üzerine eklenir",
      "vatRate": "Oran, %",
      "hintTwo": "Herhangi iki değeri girin — geri kalanı anında hesaplanır.",
      "hintOne": "Bir değer daha girin.",
      "entered": "girildi",
      "calculated": "hesaplandı",
      "clear": "Temizle",
      "profitUnit": "Birim başına kar",
      "lossUnit": "Birim başına zarar",
      "statMargin": "Kar marjı",
      "statMarkup": "Kar oranı",
      "statDiscount": "Zararsız maks. indirim",
      "noDiscount": "zaten zararda",
      "rowCost": "Maliyet",
      "rowNet": "KDV hariç fiyat",
      "rowVat": "KDV",
      "rowCustomer": "Müşterinin ödediği",
      "discTitle": "İndirim yaparsanız ne olur?",
      "discCols": [
        "İndirim",
        "Yeni fiyat",
        "Kar",
        "Marj"
      ],
      "discNote": "Uygulama %0'dan %100'e kadar tam tabloyu, başabaş grafiğini ve pazaryeri komisyonları ile vergiler sonrası net karı gösterir.",
      "mkTitle": "Pazaryeri komisyonları",
      "fee": "Komisyon, %",
      "fixed": "Sabit ücret / sipariş",
      "ship": "Kargo gideriniz / sipariş",
      "feeVatNote": "KDV mükellefi değil: {m} komisyonlarına %{v} KDV ekler, aşağıya dahil edilmiştir.",
      "rowFee": "Pazaryeri komisyonu",
      "rowFeeVat": "Komisyon KDV'si",
      "rowFixed": "Sabit ücret",
      "rowShip": "Kargo",
      "discNoteMarket": "Tablodaki kardan {m} komisyonları düşülmüştür. Uygulama gelir vergilerini, %0'dan %100'e kadar tüm indirimleri ve diğer pazaryerleriyle karşılaştırmayı ekler.",
      "errors": {
        "need": "Tek başına marj ve kar oranı yeterli değildir — maliyeti veya satış fiyatını ekleyin.",
        "margin100": "Maliyeti biliyorken kar marjı %100'ün altında olmalıdır.",
        "markupLow": "Kar elde etmek için kar oranı %0'ın üzerinde olmalıdır.",
        "negCost": "Bu değerlerle maliyet negatif çıkar.",
        "badPrice": "Bu değerlerle satış fiyatı sıfır veya negatif çıkar.",
        "fees": "Komisyonlar tüm satış fiyatını tüketiyor. Komisyonu düşürün veya fiyatı artırın.",
        "unreachable": "Bu komisyon oranlarıyla hedeflenen marja ulaşılamaz.",
        "invalid": "Girilen değerleri kontrol edin."
      }
    }
  };

  /* ---------- pure math (mirrors PricingSolver: marketplace fee, fixed fee, VAT on fees, shipping; no income taxes) ---------- */

  function round(v, digits) {
    var f = Math.pow(10, digits);
    var x = v * f;
    // half-up away from zero, robust to binary noise (1.005 -> 1.01)
    var r = Math.round(Math.abs(x) * (1 + 1e-12) + 1e-9) / f;
    return x < 0 ? -r : r;
  }
  function floor1(v) { return Math.floor(v * 10 + 1e-9) / 10; }

  /**
   * App model for one unit (R = revenue without VAT, G = R * g = price the customer pays):
   *   profit = alpha * R - C - e,  alpha = 1 - f * g * (1 + v),  e = fixed * (1 + v) + shipping
   * f = marketplace fee (share of G), v = VAT on fees (only for sellers without VAT, as in the app).
   * Without fees alpha = 1 and e = 0, which gives the plain margin calculator.
   *
   * @param known  object with exactly two of: cost, price, margin, markup, profit (numbers, % as 25 for 25%)
   * @param vatMode "none" | "included" | "ontop"
   * @param vatRate number, % (20 = 20%)
   * @param fees   optional {fee: %, fixed: money, feeVat: %, shipping: money}
   * @return {ok:true, ...} or {ok:false, error}
   */
  function solve(known, vatMode, vatRate, fees) {
    var keys = FIELDS.filter(function (f) { return known[f] != null && isFinite(known[f]); });
    if (keys.length < 2) return { ok: false, error: "two" };
    var a = keys[0], b = keys[1], va = known[a], vb = known[b];
    var g = vatMode === "none" ? 1 : 1 + (vatRate || 0) / 100;
    if (!(g > 0)) return { ok: false, error: "invalid" };
    fees = fees || {};
    var f = (fees.fee || 0) / 100;
    var v = vatMode === "none" ? (fees.feeVat || 0) / 100 : 0;
    var fixed = fees.fixed || 0, shipping = fees.shipping || 0;
    if (f < 0 || fixed < 0 || shipping < 0 || v < 0) return { ok: false, error: "invalid" };
    var alpha = 1 - f * g * (1 + v);
    var e = fixed * (1 + v) + shipping;
    if (!(alpha > 0)) return { ok: false, error: "fees" };
    function revFromPrice(p) { return vatMode === "included" ? p / g : p; }
    function factor(markupPct) { return 1 + markupPct / 100; }
    function costFrom(R, P) { return alpha * R - e - P; }
    var C, R, k, m, den;
    switch (a + "+" + b) {
      case "cost+price": C = va; R = revFromPrice(vb); break;
      case "cost+margin":
        m = vb / 100;
        if (e === 0 && alpha === 1 && 1 - m <= 0) return { ok: false, error: "margin100" };
        den = alpha - m;
        if (den <= 0) return { ok: false, error: e === 0 && alpha === 1 ? "margin100" : "unreachable" };
        C = va; R = (va + e) / den; break;
      case "cost+markup":
        k = factor(vb); if (k <= 0) return { ok: false, error: "invalid" };
        C = va; R = va * k; break;
      case "cost+profit": C = va; R = (vb + va + e) / alpha; break;
      case "price+margin": R = revFromPrice(va); C = costFrom(R, (vb / 100) * R); break;
      case "price+markup":
        k = factor(vb); if (k <= 0) return { ok: false, error: "invalid" };
        R = revFromPrice(va); C = R / k; break;
      case "price+profit": R = revFromPrice(va); C = costFrom(R, vb); break;
      case "margin+markup":
        if (e === 0) return { ok: false, error: "need" };
        m = va / 100; k = factor(vb); if (k <= 0) return { ok: false, error: "invalid" };
        den = alpha * k - 1 - m * k;
        if (Math.abs(den) < 0.005) return { ok: false, error: "need" };
        C = e / den;
        if (!(C > 0)) return { ok: false, error: "unreachable" };
        R = C * k; break;
      case "margin+profit":
        m = va / 100;
        if (m === 0) return { ok: false, error: "need" };
        R = vb / m;
        if (!(R > 0)) return { ok: false, error: "badPrice" };
        C = costFrom(R, vb); break;
      case "markup+profit":
        k = factor(va); if (k <= 0) return { ok: false, error: "invalid" };
        den = alpha * k - 1;
        if (den <= 0) return { ok: false, error: e === 0 && alpha === 1 ? "markupLow" : "unreachable" };
        C = (vb + e) / den; R = C * k; break;
      default: return { ok: false, error: "invalid" };
    }
    if (!isFinite(C) || !isFinite(R)) return { ok: false, error: "invalid" };
    if (C < 0) return { ok: false, error: "negCost" };
    if (R <= 0) return { ok: false, error: "badPrice" };
    var customer = R * g;
    var feeAmount = f * customer;
    var profit = alpha * R - C - e;
    var breakEven = 1 - (C + e) / (alpha * R);
    return {
      ok: true,
      cost: round(C, 2),
      price: round(vatMode === "included" ? customer : R, 2),
      netRevenue: round(R, 2),
      customerPrice: round(customer, 2),
      vatAmount: round(customer - R, 2),
      feeAmount: round(feeAmount, 2),
      fixedFee: round(fixed, 2),
      feeVatAmount: round(v * (feeAmount + fixed), 2),
      shipping: round(shipping, 2),
      profit: round(profit, 2),
      marginPercent: round(profit * 100 / R, 2),
      markupPercent: C > 0 ? round((R - C) * 100 / C, 2) : null,
      breakEvenDiscountPercent: breakEven >= 0 ? floor1(breakEven * 100) : null,
      _cost: C, _g: g, _alpha: alpha, _e: e
    };
  }

  /** One row of the app's discount table: discount % from the price the customer pays. */
  function discountRow(res, discount) {
    var customer = round(res.customerPrice * (100 - discount) / 100, 2);
    var revenue = customer / res._g;
    var alpha = res._alpha == null ? 1 : res._alpha, e = res._e || 0;
    var profit = round(alpha * revenue - res._cost - e, 2);
    var margin = revenue > 0 ? round(profit * 100 / revenue, 1) : -100;
    return { discount: discount, customerPrice: customer, profit: profit, marginPercent: margin };
  }

  window.MarginCalc = { solve: solve, discountRow: discountRow };

  /* ---------- UI ---------- */

  function parseNum(value) {
    if (value == null) return null;
    var s = String(value).replace(/[\s  %]/g, "");
    if (!s) return null;
    // "1.234,56" or "1,234.56" or "12,5"
    var lastComma = s.lastIndexOf(","), lastDot = s.lastIndexOf(".");
    if (lastComma > -1 && lastDot > -1) {
      if (lastComma > lastDot) s = s.replace(/\./g, "").replace(",", ".");
      else s = s.replace(/,/g, "");
    } else if (lastComma > -1) {
      s = s.replace(",", ".");
    }
    if (!/^-?\d*\.?\d+$/.test(s) && !/^-?\d+\.$/.test(s)) return null;
    var n = parseFloat(s);
    return isFinite(n) ? n : null;
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function init(root) {
    var lang = (document.documentElement.getAttribute("lang") || "en").slice(0, 2).toLowerCase();
    var t = I18N[lang] || I18N.en;
    // Marketplace pages put a JSON preset inside the root: fees, currency, VAT defaults, example values.
    var cfg = null;
    var cfgEl = root.querySelector('script[type="application/json"]');
    if (cfgEl) { try { cfg = JSON.parse(cfgEl.textContent); } catch (err) { cfg = null; } }
    var market = !!cfg;
    if (cfg && cfg.labels) {
      var t2 = {};
      Object.keys(t).forEach(function (k) { t2[k] = t[k]; });
      Object.keys(cfg.labels).forEach(function (k) { t2[k] = cfg.labels[k]; });
      t = t2;
    }
    var nf = cfg && cfg.currency
      ? new Intl.NumberFormat(t.locale, { style: "currency", currency: cfg.currency, minimumFractionDigits: 2, maximumFractionDigits: 2 })
      : new Intl.NumberFormat(t.locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    var nfInput = new Intl.NumberFormat(t.locale, { maximumFractionDigits: 2, useGrouping: false });
    var nfPct = new Intl.NumberFormat(t.locale, { maximumFractionDigits: 2 });
    var nfPct1 = new Intl.NumberFormat(t.locale, { maximumFractionDigits: 1 });
    function money(v) { return nf.format(v); }
    function pct(v, one) { return (one ? nfPct1 : nfPct).format(v) + " %"; }

    var pinned = []; // field names, oldest first
    var vatMode = market && cfg.vatMode ? cfg.vatMode : "none";
    var tracked = false;

    root.innerHTML = "";

    // Inputs
    var inPane = el("div", "mc-in");
    root.appendChild(inPane);

    // Marketplace fees (marketplace pages only)
    var feeIn = {}, feeVatNote = null, fees = null;
    if (market) {
      var mk = el("div", "mc-market");
      var mkHead = el("div", "mc-market-head");
      mkHead.appendChild(el("span", "mc-market-title", t.mkTitle));
      mkHead.appendChild(el("span", "mc-market-name", cfg.market));
      mk.appendChild(mkHead);
      var mf = el("div", "mc-mfields");
      var sym = cfg.symbol || cfg.currency || "";
      [["fee", t.fee, cfg.fee, "%"], ["fixed", t.fixed, cfg.fixed, sym], ["shipping", t.ship, cfg.shipping, sym]].forEach(function (d) {
        var lab = el("label", "mc-mfield");
        lab.appendChild(el("span", "mc-mfield-name", d[1]));
        var w = el("span", "mc-input-wrap");
        var inp = el("input", "mc-input mc-minput");
        inp.type = "text"; inp.inputMode = "decimal"; inp.autocomplete = "off";
        inp.value = d[2] ? nfInput.format(d[2]) : "";
        inp.placeholder = "0";
        inp.setAttribute("aria-label", d[1]);
        inp.addEventListener("input", recalc);
        w.appendChild(inp);
        w.appendChild(el("span", "mc-suffix", d[3]));
        lab.appendChild(w);
        mf.appendChild(lab);
        feeIn[d[0]] = inp;
      });
      mk.appendChild(mf);
      if (cfg.feeVat > 0) {
        feeVatNote = el("p", "mc-market-note", t.feeVatNote.replace("{m}", cfg.market).replace("{v}", nfPct.format(cfg.feeVat)));
        mk.appendChild(feeVatNote);
      }
      if (cfg.note) mk.appendChild(el("p", "mc-market-note", cfg.note));
      inPane.appendChild(mk);
    }
    var grid = el("div", "mc-fields");
    var inputs = {}, tags = {}, rows = {};
    FIELDS.forEach(function (f) {
      var row = el("label", "mc-field");
      var head = el("span", "mc-field-head");
      head.appendChild(el("span", "mc-field-name", t.fields[f]));
      var tag = el("span", "mc-tag");
      head.appendChild(tag);
      row.appendChild(head);
      var wrap = el("span", "mc-input-wrap");
      var input = el("input", "mc-input");
      input.type = "text";
      input.inputMode = "decimal";
      input.autocomplete = "off";
      input.placeholder = t.hints[f];
      input.setAttribute("aria-label", t.fields[f] + " (" + t.hints[f] + ")");
      input.dataset.field = f;
      wrap.appendChild(input);
      if (PERCENT[f]) wrap.appendChild(el("span", "mc-suffix", "%"));
      row.appendChild(wrap);
      grid.appendChild(row);
      inputs[f] = input; tags[f] = tag; rows[f] = row;

      input.addEventListener("focus", function () {
        if (pinned.indexOf(f) < 0 && input.value) {
          setTimeout(function () { try { input.select(); } catch (e) {} }, 0);
        }
      });
      input.addEventListener("input", function () {
        var idx = pinned.indexOf(f);
        if (idx > -1) pinned.splice(idx, 1);
        if (input.value.trim() !== "") {
          pinned.push(f);
          while (pinned.length > 2) {
            var dropped = pinned.shift();
            inputs[dropped].value = "";
          }
        }
        recalc();
      });
    });
    inPane.appendChild(grid);

    // VAT
    var vatBox = el("div", "mc-vat");
    vatBox.appendChild(el("span", "mc-vat-label", t.vat));
    var modes = el("div", "mc-modes");
    var modeBtns = {};
    [["none", t.vatNone], ["included", t.vatIncluded], ["ontop", t.vatOnTop]].forEach(function (p) {
      var b = el("button", "mc-mode", p[1]);
      b.type = "button";
      b.addEventListener("click", function () { vatMode = p[0]; renderModes(); recalc(); });
      modes.appendChild(b);
      modeBtns[p[0]] = b;
    });
    vatBox.appendChild(modes);
    var rateWrap = el("label", "mc-rate");
    rateWrap.appendChild(el("span", "mc-rate-label", t.vatRate));
    var rate = el("input", "mc-input mc-rate-input");
    var vatDefault = market && cfg.vatRate != null ? String(cfg.vatRate) : t.vatDefault;
    rate.type = "text"; rate.inputMode = "decimal"; rate.value = vatDefault === "0" ? "" : nfInput.format(parseFloat(vatDefault));
    rate.placeholder = "0";
    rate.addEventListener("input", recalc);
    rateWrap.appendChild(rate);
    vatBox.appendChild(rateWrap);
    if (!(market && cfg.hideVat)) inPane.appendChild(vatBox);

    function renderModes() {
      Object.keys(modeBtns).forEach(function (k) {
        modeBtns[k].classList.toggle("is-active", k === vatMode);
        modeBtns[k].setAttribute("aria-pressed", k === vatMode ? "true" : "false");
      });
      rateWrap.hidden = vatMode === "none";
      if (feeVatNote) feeVatNote.hidden = vatMode !== "none";
    }

    // Output
    var status = el("p", "mc-status");
    var out = el("div", "mc-out");
    out.setAttribute("aria-live", "polite");
    root.appendChild(out);

    var actions = el("div", "mc-actions");
    var clearBtn = el("button", "mc-btn", t.clear);
    clearBtn.type = "button";
    clearBtn.addEventListener("click", function () {
      pinned = [];
      FIELDS.forEach(function (f) { inputs[f].value = ""; });
      recalc();
      inputs.cost.focus();
    });
    actions.appendChild(clearBtn);
    inPane.appendChild(actions);

    function recalc() {
      var known = {};
      var bad = false;
      pinned.forEach(function (f) {
        var v = parseNum(inputs[f].value);
        if (v == null) bad = true; else known[f] = v;
      });
      FIELDS.forEach(function (f) {
        var isPinned = pinned.indexOf(f) > -1;
        rows[f].classList.toggle("is-pinned", isPinned);
        rows[f].classList.remove("is-computed");
        tags[f].textContent = isPinned ? t.entered : "";
      });
      var rateVal = parseNum(rate.value);
      fees = null;
      if (market) {
        fees = { feeVat: cfg.feeVat || 0 };
        ["fee", "fixed", "shipping"].forEach(function (k) {
          var raw = feeIn[k].value.trim();
          var v = raw === "" ? 0 : parseNum(raw);
          if (v == null || v < 0) bad = true; else fees[k] = v;
        });
      }
      var res = null;
      out.innerHTML = "";
      status.className = "mc-status";
      if (bad || (vatMode !== "none" && rate.value.trim() !== "" && (rateVal == null || rateVal < 0))) {
        res = { ok: false, error: "invalid" };
      } else if (pinned.length < 2) {
        res = { ok: false, error: pinned.length === 1 ? "one" : "two" };
      } else {
        res = solve(known, vatMode, rateVal || 0, fees);
      }
      if (!res.ok) {
        FIELDS.forEach(function (f) { if (pinned.indexOf(f) < 0) inputs[f].value = ""; });
        if (res.error === "two") status.textContent = t.hintTwo;
        else if (res.error === "one") status.textContent = t.hintOne;
        else { status.textContent = t.errors[res.error] || t.errors.invalid; status.className = "mc-status is-error"; }
        renderEmpty();
        return;
      }
      status.textContent = "";
      // fill computed fields
      var values = { cost: res.cost, price: res.price, margin: res.marginPercent, markup: res.markupPercent, profit: res.profit };
      FIELDS.forEach(function (f) {
        if (pinned.indexOf(f) > -1) return;
        var v = values[f];
        inputs[f].value = v == null ? "" : nfInput.format(v);
        rows[f].classList.add("is-computed");
        tags[f].textContent = t.calculated;
      });
      renderResult(res);
      if (!tracked && typeof window.gtag === "function") {
        tracked = true;
        window.gtag("event", "margin_calc_used", { page_language: lang, input_pair: pinned.slice().sort().join("+"), vat_mode: vatMode, market: market ? cfg.id || cfg.market : "none" });
      }
    }

    function stat(label, value, cls) {
      var s = el("div", "mc-stat" + (cls ? " " + cls : ""));
      s.appendChild(el("div", "mc-stat-value", value));
      s.appendChild(el("div", "mc-stat-label", label));
      return s;
    }

    function renderEmpty() {
      var card = el("div", "mc-card is-empty");
      var head = el("div", "mc-card-head");
      head.appendChild(el("div", "mc-card-label", t.profitUnit));
      head.appendChild(el("div", "mc-card-value", "—"));
      card.appendChild(head);
      var stats = el("div", "mc-stats");
      stats.appendChild(stat(t.statMargin, "—"));
      stats.appendChild(stat(t.statMarkup, "—"));
      stats.appendChild(stat(t.statDiscount, "—"));
      card.appendChild(stats);
      card.appendChild(status);
      out.appendChild(card);
    }

    function renderResult(res) {
      var loss = res.profit < 0;
      var card = el("div", "mc-card" + (loss ? " is-loss" : ""));
      var head = el("div", "mc-card-head");
      head.appendChild(el("div", "mc-card-label", loss ? t.lossUnit : t.profitUnit));
      head.appendChild(el("div", "mc-card-value", (res.profit > 0 ? "+" : "") + money(res.profit)));
      card.appendChild(head);

      var stats = el("div", "mc-stats");
      stats.appendChild(stat(t.statMargin, pct(res.marginPercent)));
      stats.appendChild(stat(t.statMarkup, res.markupPercent == null ? "—" : pct(res.markupPercent)));
      stats.appendChild(stat(t.statDiscount, res.breakEvenDiscountPercent == null ? t.noDiscount : pct(res.breakEvenDiscountPercent, true)));
      card.appendChild(stats);

      var dl = el("dl", "mc-break");
      function line(label, value, strong) {
        var r = el("div", "mc-break-row" + (strong ? " is-strong" : ""));
        r.appendChild(el("dt", null, label));
        r.appendChild(el("dd", null, value));
        dl.appendChild(r);
      }
      if (market) {
        line(t.rowCustomer, money(res.customerPrice), true);
        if (vatMode !== "none") line(t.rowVat, "−" + money(res.vatAmount));
        line(t.rowFee + " (" + nfPct.format(fees.fee || 0) + " %)", "−" + money(res.feeAmount));
        if (res.fixedFee > 0) line(t.rowFixed, "−" + money(res.fixedFee));
        if (res.feeVatAmount > 0) line(t.rowFeeVat, "−" + money(res.feeVatAmount));
        if (res.shipping > 0) line(t.rowShip, "−" + money(res.shipping));
        line(t.rowCost, "−" + money(res.cost));
      } else {
      line(t.rowCost, money(res.cost));
      }
      if (market) {
        // waterfall above
      } else if (vatMode !== "none") {
        line(t.rowNet, money(res.netRevenue));
        line(t.rowVat, money(res.vatAmount));
        line(t.rowCustomer, money(res.customerPrice), true);
      } else {
        line(t.fields.price, money(res.customerPrice), true);
      }
      card.appendChild(dl);
      out.appendChild(card);

      // discount preview
      var disc = el("div", "mc-disc");
      disc.appendChild(el("div", "mc-disc-title", t.discTitle));
      var table = el("table", "mc-table");
      var thead = el("thead"); var hr = el("tr");
      t.discCols.forEach(function (c) { hr.appendChild(el("th", null, c)); });
      thead.appendChild(hr); table.appendChild(thead);
      var tbody = el("tbody");
      DISCOUNTS.forEach(function (d) {
        var r = discountRow(res, d);
        var tr = el("tr", r.profit < 0 ? "is-loss" : "");
        tr.appendChild(el("td", null, "−" + d + " %"));
        tr.appendChild(el("td", null, money(r.customerPrice)));
        tr.appendChild(el("td", null, (r.profit > 0 ? "+" : "") + money(r.profit)));
        tr.appendChild(el("td", null, pct(r.marginPercent, true)));
        tbody.appendChild(tr);
      });
      table.appendChild(tbody);
      var scroll = el("div", "mc-table-wrap");
      scroll.appendChild(table);
      disc.appendChild(scroll);
      disc.appendChild(el("p", "mc-note", market ? t.discNoteMarket.replace("{m}", cfg.market) : t.discNote));
      out.appendChild(disc);
    }

    if (market && cfg.example) {
      ["cost", "price"].forEach(function (f) {
        if (cfg.example[f] != null) { inputs[f].value = nfInput.format(cfg.example[f]); pinned.push(f); }
      });
    }
    renderModes();
    recalc();
  }

  function boot() {
    var roots = document.querySelectorAll("[data-margin-calc]");
    for (var i = 0; i < roots.length; i++) init(roots[i]);
  }
  if (typeof document !== "undefined") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
    else boot();
  }
})();
