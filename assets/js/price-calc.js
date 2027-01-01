/**
 * Online unit price calculator for the Price Comparator pages (EN / UK / ES).
 * Same logic as the Android app (PriceUtils.getUnitPrice + CompareViewModel):
 *  - 2 to 5 products, mode: weight (g), volume (ml) or pieces;
 *  - weight/volume: amount >= 15 is treated as g/ml and converted to 1 kg / 1 L,
 *    a smaller amount is treated as kg/L already;
 *  - the cheapest unit price is marked as the best, others show +% vs the best;
 *  - the insight compares the best item with the second cheapest one.
 */
(function () {
  "use strict";

  var I18N = {
    en: {
      weight: "Weight, g", volume: "Volume, ml", pieces: "Qty, pcs",
      name: "Product %d", price: "Price",
      amount: { weight: "Weight (g)", volume: "Volume (ml)", pieces: "Qty (pcs)" },
      per: { weight: "/ kg", volume: "/ L", pieces: "/ pcs" },
      perLong: { weight: "per 1 kg", volume: "per 1 L", pieces: "per 1 pc" },
      best: "Best price", add: "+ Add product", remove: "Remove product", clear: "Clear",
      hintTitle: "Smart comparison",
      hintDesc: "Enter the price and weight/volume of two items to calculate the net savings",
      bestChoice: "%s is the best choice",
      saving: "%p better deal than %c (save %d %u)",
      equalTitle: "Prices are equal",
      equalDesc: "The cost %u is the same for these items",
      kgNote: "Amounts under 15 are read as kg or L, e.g. 0.87 = 870 ml.",
      pdf: "Save PDF", share: "Share", copied: "Link copied", preparing: "Preparing…",
      needTwo: "Enter at least two products",
      pdfError: "Could not create the PDF. Please try again.",
      docTitle: "Price comparison",
      colProduct: "Product", colPrice: "Price", colUnit: "Price %u", colDiff: "Difference",
      modeLine: { weight: "By weight, price per 1 kg", volume: "By volume, price per 1 L", pieces: "By quantity, price per 1 pc" },
      units: { g: "g", kg: "kg", ml: "ml", l: "L", pcs: "pcs" },
      adTitle: "Compare prices right in the store",
      adText: "The free Price Comparator app for Android does the same offline, saves every comparison and remembers prices by shop.",
      adLink: "Get it free on Google Play",
      qrCaption: "Scan to install",
      madeAt: "Calculated at fomichovapps.com",
      shareHead: "Price comparison (%u):",
      shareOpen: "Open this comparison:",
      shareApp: "Free Price Comparator app for Android:"
    },
    uk: {
      weight: "Вага, г", volume: "Об'єм, мл", pieces: "К-сть, шт",
      name: "Товар %d", price: "Ціна",
      amount: { weight: "Вага (г)", volume: "Об'єм (мл)", pieces: "К-сть (шт)" },
      per: { weight: "/ кг", volume: "/ л", pieces: "/ шт" },
      perLong: { weight: "за 1 кг", volume: "за 1 л", pieces: "за 1 шт" },
      best: "Найкраща ціна", add: "+ Додати товар", remove: "Прибрати товар", clear: "Очистити",
      hintTitle: "Розумне порівняння",
      hintDesc: "Введіть ціну та вагу/об'єм двох товарів для розрахунку чистої вигоди",
      bestChoice: "%s — найкращий вибір",
      saving: "На %p вигідніше за %c (економія %d %u)",
      equalTitle: "Ціни однакові",
      equalDesc: "Вартість %u у цих товарів однакова",
      kgNote: "Число менше 15 рахується як кг або л, наприклад 0,87 = 870 мл.",
      pdf: "Зберегти PDF", share: "Поділитися", copied: "Посилання скопійовано", preparing: "Готую…",
      needTwo: "Введіть щонайменше два товари",
      pdfError: "Не вдалося створити PDF. Спробуйте ще раз.",
      docTitle: "Порівняння цін",
      colProduct: "Товар", colPrice: "Ціна", colUnit: "Ціна %u", colDiff: "Різниця",
      modeLine: { weight: "За вагою, ціна за 1 кг", volume: "За об'ємом, ціна за 1 л", pieces: "За кількістю, ціна за 1 шт" },
      units: { g: "г", kg: "кг", ml: "мл", l: "л", pcs: "шт" },
      adTitle: "Порівнюйте ціни прямо в магазині",
      adText: "Безкоштовний додаток Price Comparator для Android рахує так само без інтернету, зберігає порівняння і пам'ятає ціни за магазинами.",
      adLink: "Встановити безкоштовно з Google Play",
      qrCaption: "Скануйте, щоб встановити",
      madeAt: "Розраховано на fomichovapps.com",
      shareHead: "Порівняння цін (%u):",
      shareOpen: "Відкрити розрахунок:",
      shareApp: "Безкоштовний додаток Price Comparator для Android:"
    },
    es: {
      weight: "Peso, g", volume: "Volumen, ml", pieces: "Cant., uds",
      name: "Producto %d", price: "Precio",
      amount: { weight: "Peso (g)", volume: "Volumen (ml)", pieces: "Cant. (uds)" },
      per: { weight: "/ kg", volume: "/ L", pieces: "/ ud" },
      perLong: { weight: "por 1 kg", volume: "por 1 L", pieces: "por 1 ud" },
      best: "Mejor precio", add: "+ Añadir producto", remove: "Quitar producto", clear: "Borrar",
      hintTitle: "Comparación inteligente",
      hintDesc: "Ingresa el precio y el peso/volumen de dos productos para calcular el ahorro neto",
      bestChoice: "%s es la mejor opción",
      saving: "Un %p más rentable que %c (ahorro de %d %u)",
      equalTitle: "Precios iguales",
      equalDesc: "El coste %u es exactamente el mismo para estos artículos",
      kgNote: "Las cantidades menores de 15 se leen como kg o L, p. ej. 0,87 = 870 ml.",
      pdf: "Guardar PDF", share: "Compartir", copied: "Enlace copiado", preparing: "Preparando…",
      needTwo: "Introduce al menos dos productos",
      pdfError: "No se pudo crear el PDF. Inténtalo de nuevo.",
      docTitle: "Comparación de precios",
      colProduct: "Producto", colPrice: "Precio", colUnit: "Precio %u", colDiff: "Diferencia",
      modeLine: { weight: "Por peso, precio por 1 kg", volume: "Por volumen, precio por 1 L", pieces: "Por cantidad, precio por 1 ud" },
      units: { g: "g", kg: "kg", ml: "ml", l: "L", pcs: "uds" },
      adTitle: "Compara precios en el súper",
      adText: "La app gratuita Price Comparator para Android hace lo mismo sin conexión, guarda cada comparación y recuerda los precios por tienda.",
      adLink: "Descargar gratis en Google Play",
      qrCaption: "Escanea para instalar",
      madeAt: "Calculado en fomichovapps.com",
      shareHead: "Comparación de precios (%u):",
      shareOpen: "Abrir esta comparación:",
      shareApp: "App gratuita Price Comparator para Android:"
    },
    de: {
      "weight": "Gewicht, g",
      "volume": "Volumen, ml",
      "pieces": "Menge, Stk.",
      "name": "Produkt %d",
      "price": "Preis",
      "amount": {
            "weight": "Gewicht (g)",
            "volume": "Volumen (ml)",
            "pieces": "Menge (Stk.)"
      },
      "per": {
            "weight": "/ kg",
            "volume": "/ L",
            "pieces": "/ Stk."
      },
      "perLong": {
            "weight": "pro 1 kg",
            "volume": "pro 1 L",
            "pieces": "pro 1 Stk."
      },
      "best": "Bester Preis",
      "add": "+ Produkt hinzufügen",
      "remove": "Produkt entfernen",
      "clear": "Leeren",
      "hintTitle": "Smarter Preisvergleich",
      "hintDesc": "Geben Sie Preis und Gewicht/Volumen von zwei Artikeln ein, um die Ersparnis zu berechnen",
      "bestChoice": "%s ist die beste Wahl",
      "saving": "%p günstiger als %c (Ersparnis: %d %u)",
      "equalTitle": "Preise sind identisch",
      "equalDesc": "Der Grundpreis %u ist bei diesen Artikeln gleich",
      "kgNote": "Werte unter 15 werden als kg oder L gelesen, z. B. 0.87 = 870 ml.",
      "pdf": "PDF speichern",
      "share": "Teilen",
      "copied": "Link kopiert",
      "preparing": "Wird vorbereitet…",
      "needTwo": "Mindestens zwei Produkte eingeben",
      "pdfError": "PDF konnte nicht erstellt werden. Bitte erneut versuchen.",
      "docTitle": "Preisvergleich",
      "colProduct": "Produkt",
      "colPrice": "Preis",
      "colUnit": "Preis %u",
      "colDiff": "Unterschied",
      "modeLine": {
            "weight": "Nach Gewicht, Preis pro 1 kg",
            "volume": "Nach Volumen, Preis pro 1 L",
            "pieces": "Nach Stückzahl, Preis pro 1 Stk."
      },
      "units": {
            "g": "g",
            "kg": "kg",
            "ml": "ml",
            "l": "L",
            "pcs": "Stk."
      },
      "adTitle": "Preise direkt im Supermarkt vergleichen",
      "adText": "Die kostenlose Price Comparator App für Android erledigt dasselbe offline, speichert jeden Vergleich und merkt sich Preise nach Geschäft.",
      "adLink": "Kostenlos bei Google Play holen",
      "qrCaption": "Zum Installieren scannen",
      "madeAt": "Berechnet auf fomichovapps.com",
      "shareHead": "Preisvergleich (%u):",
      "shareOpen": "Diesen Vergleich öffnen:",
      "shareApp": "Kostenlose Price Comparator App für Android:"
    },
    fr: {
      "weight": "Poids, g",
      "volume": "Volume, ml",
      "pieces": "Qté, pce",
      "name": "Produit %d",
      "price": "Prix",
      "amount": {
            "weight": "Poids (g)",
            "volume": "Volume (ml)",
            "pieces": "Qté (pce)"
      },
      "per": {
            "weight": "/ kg",
            "volume": "/ L",
            "pieces": "/ pce"
      },
      "perLong": {
            "weight": "pour 1 kg",
            "volume": "pour 1 L",
            "pieces": "pour 1 pce"
      },
      "best": "Meilleur prix",
      "add": "+ Ajouter un produit",
      "remove": "Supprimer le produit",
      "clear": "Effacer",
      "hintTitle": "Comparaison intelligente",
      "hintDesc": "Saisissez le prix et le poids/volume de deux articles pour calculer l'économie nette",
      "bestChoice": "%s est le meilleur choix",
      "saving": "%p plus avantageux que %c (économie de %d %u)",
      "equalTitle": "Prix identiques",
      "equalDesc": "Le coût %u est identique pour ces articles",
      "kgNote": "Les valeurs inférieures à 15 sont lues en kg ou L, ex. 0.87 = 870 ml.",
      "pdf": "Enregistrer en PDF",
      "share": "Partager",
      "copied": "Lien copié",
      "preparing": "Préparation…",
      "needTwo": "Saisissez au moins deux produits",
      "pdfError": "Impossible de créer le PDF. Veuillez réessayer.",
      "docTitle": "Comparaison de prix",
      "colProduct": "Produit",
      "colPrice": "Prix",
      "colUnit": "Prix %u",
      "colDiff": "Écart",
      "modeLine": {
            "weight": "Au poids, prix pour 1 kg",
            "volume": "Au volume, prix pour 1 L",
            "pieces": "À la quantité, prix pour 1 pce"
      },
      "units": {
            "g": "g",
            "kg": "kg",
            "ml": "ml",
            "l": "L",
            "pcs": "pce"
      },
      "adTitle": "Comparez les prix directement en rayon",
      "adText": "L'application gratuite Price Comparator pour Android fait la même chose hors ligne, enregistre chaque comparaison et mémorise les prix par magasin.",
      "adLink": "Télécharger gratuitement sur Google Play",
      "qrCaption": "Scanner pour installer",
      "madeAt": "Calculé sur fomichovapps.com",
      "shareHead": "Comparaison de prix (%u) :",
      "shareOpen": "Ouvrir cette comparaison :",
      "shareApp": "Application gratuite Price Comparator pour Android :"
    },
    pt: {
      "weight": "Peso, g",
      "volume": "Volume, ml",
      "pieces": "Qtd., un.",
      "name": "Produto %d",
      "price": "Preço",
      "amount": {
            "weight": "Peso (g)",
            "volume": "Volume (ml)",
            "pieces": "Qtd. (un.)"
      },
      "per": {
            "weight": "/ kg",
            "volume": "/ L",
            "pieces": "/ un."
      },
      "perLong": {
            "weight": "por 1 kg",
            "volume": "por 1 L",
            "pieces": "por 1 un."
      },
      "best": "Melhor preço",
      "add": "+ Adicionar produto",
      "remove": "Remover produto",
      "clear": "Limpar",
      "hintTitle": "Comparação inteligente",
      "hintDesc": "Informe o preço e o peso/volume de dois itens para calcular a economia líquida",
      "bestChoice": "%s é a melhor escolha",
      "saving": "%p mais barato que %c (economia de %d %u)",
      "equalTitle": "Os preços são iguais",
      "equalDesc": "O custo %u é o mesmo para estes itens",
      "kgNote": "Valores abaixo de 15 são lidos como kg ou L, ex.: 0.87 = 870 ml.",
      "pdf": "Salvar PDF",
      "share": "Compartilhar",
      "copied": "Link copiado",
      "preparing": "Preparando…",
      "needTwo": "Informe pelo menos dois produtos",
      "pdfError": "Não foi possível gerar o PDF. Tente novamente.",
      "docTitle": "Comparação de preços",
      "colProduct": "Produto",
      "colPrice": "Preço",
      "colUnit": "Preço %u",
      "colDiff": "Diferença",
      "modeLine": {
            "weight": "Por peso, preço por 1 kg",
            "volume": "Por volume, preço por 1 L",
            "pieces": "Por quantidade, preço por 1 un."
      },
      "units": {
            "g": "g",
            "kg": "kg",
            "ml": "ml",
            "l": "L",
            "pcs": "un."
      },
      "adTitle": "Compare preços direto no mercado",
      "adText": "O app gratuito Price Comparator para Android faz o mesmo offline, salva cada comparação e guarda os preços por loja.",
      "adLink": "Baixar grátis no Google Play",
      "qrCaption": "Escaneie para instalar",
      "madeAt": "Calculado em fomichovapps.com",
      "shareHead": "Comparação de preços (%u):",
      "shareOpen": "Abrir esta comparação:",
      "shareApp": "App gratuito Price Comparator para Android:"
    },
    pl: {
      "weight": "Waga, g",
      "volume": "Objętość, ml",
      "pieces": "Ilość, szt.",
      "name": "Produkt %d",
      "price": "Cena",
      "amount": {
            "weight": "Waga (g)",
            "volume": "Objętość (ml)",
            "pieces": "Ilość (szt.)"
      },
      "per": {
            "weight": "/ kg",
            "volume": "/ l",
            "pieces": "/ szt."
      },
      "perLong": {
            "weight": "za 1 kg",
            "volume": "za 1 l",
            "pieces": "za 1 szt."
      },
      "best": "Najlepsza cena",
      "add": "+ Dodaj produkt",
      "remove": "Usuń produkt",
      "clear": "Wyczyść",
      "hintTitle": "Inteligentne porównanie",
      "hintDesc": "Wpisz cenę oraz wagę/objętość dwóch produktów, aby obliczyć oszczędność",
      "bestChoice": "%s to najlepszy wybór",
      "saving": "%p taniej niż %c (oszczędzasz %d %u)",
      "equalTitle": "Ceny są równe",
      "equalDesc": "Koszt %u jest taki sam dla tych produktów",
      "kgNote": "Wartości poniżej 15 są traktowane jako kg lub l, np. 0.87 = 870 ml.",
      "pdf": "Zapisz PDF",
      "share": "Udostępnij",
      "copied": "Skopiowano link",
      "preparing": "Przygotowywanie…",
      "needTwo": "Wpisz co najmniej dwa produkty",
      "pdfError": "Nie udało się utworzyć pliku PDF. Spróbuj ponownie.",
      "docTitle": "Porównanie cen",
      "colProduct": "Produkt",
      "colPrice": "Cena",
      "colUnit": "Cena %u",
      "colDiff": "Różnica",
      "modeLine": {
            "weight": "Według wagi, cena za 1 kg",
            "volume": "Według objętości, cena za 1 l",
            "pieces": "Według liczby sztuk, cena za 1 szt."
      },
      "units": {
            "g": "g",
            "kg": "kg",
            "ml": "ml",
            "l": "l",
            "pcs": "szt."
      },
      "adTitle": "Porównuj ceny prosto w sklepie",
      "adText": "Darmowa aplikacja Price Comparator na Android działa tak samo offline, zapisuje każde porównanie i zapamiętuje ceny według sklepów.",
      "adLink": "Pobierz za darmo z Google Play",
      "qrCaption": "Zeskanuj, aby zainstalować",
      "madeAt": "Obliczono na fomichovapps.com",
      "shareHead": "Porównanie cen (%u):",
      "shareOpen": "Otwórz to porównanie:",
      "shareApp": "Darmowa aplikacja Price Comparator na Android:"
    },
    tr: {
      "weight": "Ağırlık, g",
      "volume": "Hacim, ml",
      "pieces": "Miktar, adet",
      "name": "Ürün %d",
      "price": "Fiyat",
      "amount": {
        "weight": "Ağırlık (g)",
        "volume": "Hacim (ml)",
        "pieces": "Miktar (adet)"
      },
      "per": {
        "weight": "/ kg",
        "volume": "/ L",
        "pieces": "/ adet"
      },
      "perLong": {
        "weight": "1 kg başına",
        "volume": "1 L başına",
        "pieces": "1 adet başına"
      },
      "best": "En iyi fiyat",
      "add": "+ Ürün ekle",
      "remove": "Ürünü kaldır",
      "clear": "Temizle",
      "hintTitle": "Akıllı karşılaştırma",
      "hintDesc": "Net tasarrufu hesaplamak için iki ürünün fiyatını ve ağırlık/hacmini girin",
      "bestChoice": "%s en iyi seçim",
      "saving": "%c ürününe göre %p daha avantajlı (%d %u tasarruf)",
      "equalTitle": "Fiyatlar eşit",
      "equalDesc": "Bu ürünler için %u fiyatı aynı",
      "kgNote": "15'in altındaki değerler kg veya L olarak okunur, ör. 0.87 = 870 ml.",
      "pdf": "PDF Kaydet",
      "share": "Paylaş",
      "copied": "Bağlantı kopyalandı",
      "preparing": "Hazırlanıyor…",
      "needTwo": "En az iki ürün girin",
      "pdfError": "PDF oluşturulamadı. Lütfen tekrar deneyin.",
      "docTitle": "Fiyat karşılaştırması",
      "colProduct": "Ürün",
      "colPrice": "Fiyat",
      "colUnit": "Fiyat %u",
      "colDiff": "Fark",
      "modeLine": {
        "weight": "Ağırlığa göre, 1 kg fiyatı",
        "volume": "Hacme göre, 1 L fiyatı",
        "pieces": "Adede göre, 1 adet fiyatı"
      },
      "units": {
        "g": "g",
        "kg": "kg",
        "ml": "ml",
        "l": "L",
        "pcs": "adet"
      },
      "adTitle": "Fiyatları doğrudan markette karşılaştırın",
      "adText": "Android için ücretsiz Price Comparator uygulaması aynı işlemi çevrimdışı yapar, her karşılaştırmayı kaydeder ve mağazaya göre fiyatları hatırlar.",
      "adLink": "Google Play'den ücretsiz edinin",
      "qrCaption": "Yüklemek için okutun",
      "madeAt": "fomichovapps.com üzerinde hesaplandı",
      "shareHead": "Fiyat karşılaştırması (%u):",
      "shareOpen": "Bu karşılaştırmayı aç:",
      "shareApp": "Android için ücretsiz Price Comparator uygulaması:"
    }
  };

  // "How much do X grams cost" calculator: price per kg or L -> cost of the amount
  var GRAM_I18N = {
    en: {"weight": "By weight, kg", "volume": "By volume, L", "price": {"weight": "Price per 1 kg", "volume": "Price per 1 L"}, "amount": {"weight": "How many grams", "volume": "How many ml"}, "hint": "Enter the price and the amount"},
    uk: {"weight": "За вагою, кг", "volume": "За об'ємом, л", "price": {"weight": "Ціна за 1 кг", "volume": "Ціна за 1 л"}, "amount": {"weight": "Скільки грамів", "volume": "Скільки мл"}, "hint": "Введіть ціну і кількість"},
    es: {"weight": "Por peso, kg", "volume": "Por volumen, L", "price": {"weight": "Precio por 1 kg", "volume": "Precio por 1 L"}, "amount": {"weight": "Cuántos gramos", "volume": "Cuántos ml"}, "hint": "Escribe el precio y la cantidad"},
    de: {"weight": "Nach Gewicht, kg", "volume": "Nach Volumen, L", "price": {"weight": "Preis pro 1 kg", "volume": "Preis pro 1 L"}, "amount": {"weight": "Wie viel Gramm", "volume": "Wie viel ml"}, "hint": "Preis und Menge eingeben"},
    fr: {"weight": "Au poids, kg", "volume": "Au volume, L", "price": {"weight": "Prix pour 1 kg", "volume": "Prix pour 1 L"}, "amount": {"weight": "Combien de grammes", "volume": "Combien de ml"}, "hint": "Saisissez le prix et la quantité"},
    pt: {"weight": "Por peso, kg", "volume": "Por volume, L", "price": {"weight": "Preço de 1 kg", "volume": "Preço de 1 L"}, "amount": {"weight": "Quantos gramas", "volume": "Quantos ml"}, "hint": "Digite o preço e a quantidade"},
    pl: {"weight": "Według wagi, kg", "volume": "Według objętości, l", "price": {"weight": "Cena za 1 kg", "volume": "Cena za 1 l"}, "amount": {"weight": "Ile gramów", "volume": "Ile ml"}, "hint": "Wpisz cenę i ilość"},
    tr: {"weight": "Ağırlığa göre, kg", "volume": "Hacme göre, L", "price": {"weight": "1 kg fiyatı", "volume": "1 L fiyatı"}, "amount": {"weight": "Kaç gram", "volume": "Kaç ml"}, "hint": "Fiyatı ve miktarı yazın"}
  };

  var LOCALES = { uk: "uk-UA", es: "es-ES", de: "de-DE", fr: "fr-FR", pt: "pt-BR", pl: "pl-PL", tr: "tr-TR" };

  var MAX_ITEMS = 5, MIN_ITEMS = 2;
  var PLAY_URL = "https://play.google.com/store/apps/details?id=com.gmail.fomichov.m.compareprice";
  var MODES = { w: "weight", v: "volume", p: "pieces" };

  // Base URL of /assets/ (this file lives in /assets/js/)
  var ASSETS = (function () {
    var cs = document.currentScript;
    var src = cs && cs.src ? cs.src : "";
    return src ? src.replace(/js\/price-calc\.js(?:[?#].*)?$/, "") : "/assets/";
  })();

  var scriptCache = {};
  function loadScript(src) {
    if (!scriptCache[src]) {
      scriptCache[src] = new Promise(function (resolve, reject) {
        var s = document.createElement("script");
        s.src = src; s.async = true;
        s.onload = resolve;
        s.onerror = function () { delete scriptCache[src]; reject(new Error("load " + src)); };
        document.head.appendChild(s);
      });
    }
    return scriptCache[src];
  }

  function fetchBase64(url) {
    return fetch(url).then(function (r) {
      if (!r.ok) throw new Error("fetch " + url);
      return r.arrayBuffer();
    }).then(function (buf) {
      var bytes = new Uint8Array(buf), bin = "", CH = 0x8000;
      for (var i = 0; i < bytes.length; i += CH) {
        bin += String.fromCharCode.apply(null, bytes.subarray(i, i + CH));
      }
      return btoa(bin);
    });
  }

  function withUtm(url, source, medium, campaign) {
    var u = new URL(url);
    u.searchParams.set("utm_source", source);
    u.searchParams.set("utm_medium", medium);
    u.searchParams.set("utm_campaign", campaign);
    return u.toString();
  }

  // Calculation <-> URL hash (#calc=...), base64url of UTF-8 JSON
  function encodeState(state) {
    var code = state.mode === "volume" ? "v" : state.mode === "pieces" ? "p" : "w";
    var data = [code].concat(state.items.map(function (i) {
      return [i.price.trim(), i.amount.trim(), i.name.trim().slice(0, 40)];
    }));
    var bytes = new TextEncoder().encode(JSON.stringify(data)), bin = "";
    bytes.forEach(function (b) { bin += String.fromCharCode(b); });
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function decodeState(str) {
    try {
      var b64 = str.replace(/-/g, "+").replace(/_/g, "/");
      while (b64.length % 4) b64 += "=";
      var bin = atob(b64), bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      var data = JSON.parse(new TextDecoder().decode(bytes));
      if (!Array.isArray(data) || !MODES[data[0]]) return null;
      var num = /^\d{0,9}(?:[.,]\d{0,6})?$/;
      var items = data.slice(1, 1 + MAX_ITEMS).filter(Array.isArray).map(function (x) {
        var price = String(x[0] == null ? "" : x[0]).slice(0, 16);
        var amount = String(x[1] == null ? "" : x[1]).slice(0, 16);
        return {
          price: num.test(price) ? price : "",
          amount: num.test(amount) ? amount : "",
          name: String(x[2] == null ? "" : x[2]).replace(/[\u0000-\u001f]/g, " ").slice(0, 40)
        };
      });
      if (items.length < MIN_ITEMS) return null;
      return { mode: MODES[data[0]], items: items };
    } catch (e) {
      return null;
    }
  }

  function parseNum(value) {
    if (value == null) return 0;
    var s = String(value).trim().replace(/\s/g, "").replace(",", ".");
    if (s === "" || s === ".") return 0;
    var n = Number(s);
    return isFinite(n) ? n : 0;
  }

  function round2(v) {
    if (!isFinite(v)) return 0;
    return Math.round((v + Number.EPSILON) * 100) / 100;
  }

  // Port of PriceUtils.getUnitPrice
  function unitPrice(priceStr, amountStr, isPiece) {
    var price = parseNum(priceStr), amount = parseNum(amountStr);
    if (amount === 0) return 0;
    var multiplier = (!isPiece && amount >= 15) ? 1000 : 1;
    return round2((price / amount) * multiplier);
  }

  // Cost of an amount in g or ml when the price per 1 kg or 1 L is known
  function gramCost(perKg, amount) { return round2(perKg * amount / 1000); }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function init(root) {
    var lang = (document.documentElement.getAttribute("lang") || "en").slice(0, 2).toLowerCase();
    var t = I18N[lang] || I18N.en;
    var nf = new Intl.NumberFormat(LOCALES[lang] || "en-US",
      { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    var state = { mode: "weight", items: [], nextId: 1 };
    var tracked = false;

    var nf3 = new Intl.NumberFormat(LOCALES[lang] || "en-US",
      { maximumFractionDigits: 3 });
    var campaign = "price_calc_" + lang;
    var last = null; // results of the latest recalc()

    function newItem() { return { id: state.nextId++, name: "", price: "", amount: "" }; }

    var fromLink = null;
    var hm = /^#calc=([A-Za-z0-9_-]+)/.exec(window.location.hash || "");
    if (hm) fromLink = decodeState(hm[1]);
    if (fromLink) {
      state.mode = fromLink.mode;
      fromLink.items.forEach(function (x) {
        var it = newItem();
        it.price = x.price; it.amount = x.amount; it.name = x.name;
        state.items.push(it);
      });
    } else {
      state.items.push(newItem(), newItem());
    }

    root.textContent = "";

    // Unit mode switch
    var modes = el("div", "pc-modes");
    modes.setAttribute("role", "group");
    ["weight", "volume", "pieces"].forEach(function (m) {
      var b = el("button", "pc-mode", t[m]);
      b.type = "button";
      b.setAttribute("data-mode", m);
      b.addEventListener("click", function () {
        state.mode = m;
        render();
      });
      modes.appendChild(b);
    });
    root.appendChild(modes);

    var list = el("div", "pc-list");
    root.appendChild(list);

    var note = el("p", "pc-note", t.kgNote);
    root.appendChild(note);

    var actions = el("div", "pc-actions");
    var addBtn = el("button", "pc-btn pc-btn-add", t.add);
    addBtn.type = "button";
    addBtn.addEventListener("click", function () {
      if (state.items.length < MAX_ITEMS) {
        state.items.push(newItem());
        render();
        var inputs = list.querySelectorAll(".pc-price");
        if (inputs.length) inputs[inputs.length - 1].focus();
      }
    });
    var clearBtn = el("button", "pc-btn pc-btn-clear", t.clear);
    clearBtn.type = "button";
    clearBtn.addEventListener("click", function () {
      state.items = [newItem(), newItem()];
      render();
    });
    actions.appendChild(addBtn);
    actions.appendChild(clearBtn);
    root.appendChild(actions);

    var insight = el("div", "pc-insight");
    insight.setAttribute("aria-live", "polite");
    root.appendChild(insight);

    // Save as PDF / Share
    var exportRow = el("div", "pc-export");
    var pdfBtn = el("button", "pc-btn pc-btn-pdf", t.pdf);
    pdfBtn.type = "button";
    var shareBtn = el("button", "pc-btn pc-btn-share", t.share);
    shareBtn.type = "button";
    var exportMsg = el("span", "pc-export-msg");
    exportMsg.setAttribute("role", "status");
    exportRow.appendChild(pdfBtn);
    exportRow.appendChild(shareBtn);
    exportRow.appendChild(exportMsg);
    root.appendChild(exportRow);

    var msgTimer = null;
    function flash(text) {
      exportMsg.textContent = text;
      clearTimeout(msgTimer);
      msgTimer = setTimeout(function () { exportMsg.textContent = ""; }, 3500);
    }
    function track(name, params) {
      if (typeof window.gtag === "function") {
        params.page_language = lang;
        window.gtag("event", name, params);
      }
    }

    function makeInput(cls, value, placeholder, mode, onInput) {
      var i = el("input", "pc-input " + cls);
      i.type = "text";
      i.value = value;
      i.placeholder = placeholder;
      i.setAttribute("aria-label", placeholder);
      if (mode) i.setAttribute("inputmode", mode);
      i.autocomplete = "off";
      i.addEventListener("input", function () { onInput(i.value); recalc(); });
      return i;
    }

    // The caption stays visible after the field is filled (a placeholder does not)
    function labelled(input) {
      var wrap = el("label", "pc-field");
      wrap.appendChild(el("span", "pc-label", input.placeholder));
      input.placeholder = "";
      wrap.appendChild(input);
      return wrap;
    }

    function render() {
      modes.querySelectorAll(".pc-mode").forEach(function (b) {
        var on = b.getAttribute("data-mode") === state.mode;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      note.style.display = state.mode === "pieces" ? "none" : "";
      list.textContent = "";
      state.items.forEach(function (item, idx) {
        var row = el("div", "pc-row");
        row.setAttribute("data-id", item.id);
        var head = el("div", "pc-row-head");
        head.appendChild(makeInput("pc-name", item.name, t.name.replace("%d", idx + 1), null,
          function (v) { item.name = v; }));
        if (state.items.length > MIN_ITEMS) {
          var del = el("button", "pc-del", "×");
          del.type = "button";
          del.setAttribute("aria-label", t.remove);
          del.title = t.remove;
          del.addEventListener("click", function () {
            state.items = state.items.filter(function (x) { return x.id !== item.id; });
            render();
          });
          head.appendChild(del);
        }
        row.appendChild(head);
        var fields = el("div", "pc-fields");
        fields.appendChild(labelled(makeInput("pc-price", item.price, t.price, "decimal",
          function (v) { item.price = v; })));
        fields.appendChild(labelled(makeInput("pc-amount", item.amount, t.amount[state.mode],
          state.mode === "pieces" ? "numeric" : "decimal", function (v) { item.amount = v; })));
        row.appendChild(fields);
        row.appendChild(el("div", "pc-result"));
        list.appendChild(row);
      });
      addBtn.disabled = state.items.length >= MAX_ITEMS;
      addBtn.style.display = state.items.length >= MAX_ITEMS ? "none" : "";
      recalc();
    }

    function displayName(item, idx) {
      var n = item.name.trim();
      return n || t.name.replace("%d", idx + 1);
    }

    function recalc() {
      var isPiece = state.mode === "pieces";
      var calc = state.items.map(function (item) {
        var up = null;
        if (item.price.trim() !== "" && item.amount.trim() !== "") {
          var p = unitPrice(item.price, item.amount, isPiece);
          up = p > 0 ? p : null;
        }
        return up;
      });
      var valid = calc.filter(function (x) { return x != null; });
      var min = valid.length ? Math.min.apply(null, valid) : null;
      last = { calc: calc, min: min, ready: valid.length >= 2, mode: state.mode };
      [pdfBtn, shareBtn].forEach(function (b) {
        b.disabled = !last.ready;
        b.title = last.ready ? "" : t.needTwo;
      });

      var rows = list.querySelectorAll(".pc-row");
      calc.forEach(function (up, idx) {
        var row = rows[idx];
        if (!row) return;
        var res = row.querySelector(".pc-result");
        res.textContent = "";
        row.classList.remove("is-best");
        if (up == null) return;
        var unit = el("span", "pc-unit", nf.format(up) + " ");
        unit.appendChild(el("span", "pc-per", t.per[state.mode]));
        res.appendChild(unit);
        if (valid.length >= 2) {
          if (Math.abs(up - min) < 0.0001) {
            row.classList.add("is-best");
            res.appendChild(el("span", "pc-badge", t.best));
          } else {
            res.appendChild(el("span", "pc-diff", "+" + nf.format(((up - min) / min) * 100) + "%"));
          }
        }
      });

      // Insight card (best vs second cheapest)
      insight.textContent = "";
      var ranked = [];
      calc.forEach(function (up, idx) { if (up != null) ranked.push({ up: up, idx: idx }); });
      if (ranked.length < 2) {
        insight.className = "pc-insight";
        insight.appendChild(el("div", "pc-insight-title", t.hintTitle));
        insight.appendChild(el("div", "pc-insight-desc", t.hintDesc));
        return;
      }
      ranked.sort(function (a, b) { return a.up - b.up || a.idx - b.idx; });
      var best = ranked[0], comp = ranked[1];
      var diff = Math.max(0, comp.up - best.up);
      var unitLong = t.perLong[state.mode];
      if (diff < 0.0001) {
        insight.className = "pc-insight is-equal";
        insight.appendChild(el("div", "pc-insight-title", t.equalTitle));
        insight.appendChild(el("div", "pc-insight-desc", t.equalDesc.replace("%u", unitLong)));
      } else {
        insight.className = "pc-insight is-win";
        var pct = (diff / best.up) * 100;
        insight.appendChild(el("div", "pc-insight-title",
          t.bestChoice.replace("%s", displayName(state.items[best.idx], best.idx))));
        insight.appendChild(el("div", "pc-insight-desc", t.saving
          .replace("%p", nf.format(pct) + "%")
          .replace("%c", displayName(state.items[comp.idx], comp.idx))
          .replace("%d", nf.format(diff))
          .replace("%u", unitLong)));
      }
      if (!tracked && typeof window.gtag === "function") {
        tracked = true;
        window.gtag("event", "price_calc_used", { page_language: lang, unit_mode: state.mode });
      }
    }

    // ---- Shared helpers for PDF and share ----
    function amountText(item) {
      var a = parseNum(item.amount);
      if (state.mode === "pieces") return nf3.format(a) + " " + t.units.pcs;
      var big = a >= 15;
      if (state.mode === "volume") return nf3.format(a) + " " + (big ? t.units.ml : t.units.l);
      return nf3.format(a) + " " + (big ? t.units.g : t.units.kg);
    }

    function rowsData() {
      var out = [];
      state.items.forEach(function (item, idx) {
        var up = last.calc[idx];
        if (up == null) return;
        var isBest = Math.abs(up - last.min) < 0.0001;
        out.push({
          n: out.length + 1,
          name: displayName(item, idx),
          price: nf.format(parseNum(item.price)),
          amount: amountText(item),
          unit: nf.format(up) + " " + t.per[state.mode],
          best: isBest,
          diff: isBest ? t.best : "+" + nf.format(((up - last.min) / last.min) * 100) + "%"
        });
      });
      return out;
    }

    function insightText() {
      var title = insight.querySelector(".pc-insight-title");
      var desc = insight.querySelector(".pc-insight-desc");
      return { title: title ? title.textContent : "", desc: desc ? desc.textContent : "" };
    }

    function pageUrl(medium) {
      var base = window.location.origin + window.location.pathname;
      if (!/^https?:/.test(base)) base = "https://fomichovapps.com/" + lang + "/price-comparator/";
      return withUtm(base, "price_calc", medium, campaign) + "#calc=" + encodeState(state);
    }

    // ---- Share ----
    function shareText() {
      var lines = [t.shareHead.replace("%u", t.perLong[state.mode])];
      rowsData().forEach(function (r) {
        lines.push(r.n + ". " + r.name + ": " + r.price + " / " + r.amount + " = " + r.unit +
          (r.best ? " (" + t.best + ")" : " (" + r.diff + ")"));
      });
      var ins = insightText();
      if (ins.title) lines.push("", ins.title + ". " + ins.desc);
      lines.push("", t.shareOpen, pageUrl("share"));
      lines.push("", t.shareApp, withUtm(PLAY_URL, "fomichovapps_website", "share", campaign));
      return lines.join("\n");
    }

    function copyText(text) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        return navigator.clipboard.writeText(text);
      }
      return new Promise(function (resolve, reject) {
        var ta = document.createElement("textarea");
        ta.value = text; ta.setAttribute("readonly", "");
        ta.style.position = "fixed"; ta.style.opacity = "0";
        document.body.appendChild(ta); ta.select();
        var ok = false;
        try { ok = document.execCommand("copy"); } catch (e) {}
        document.body.removeChild(ta);
        if (ok) { resolve(); } else { reject(new Error("copy")); }
      });
    }

    shareBtn.addEventListener("click", function () {
      if (!last || !last.ready) return;
      var text = shareText();
      if (navigator.share) {
        navigator.share({ title: t.docTitle, text: text }).then(function () {
          track("price_calc_share", { method: "share", unit_mode: state.mode });
        }).catch(function (err) {
          if (err && err.name === "AbortError") return;
          copyText(text).then(function () {
            flash(t.copied);
            track("price_calc_share", { method: "copy", unit_mode: state.mode });
          }).catch(function () {});
        });
      } else {
        copyText(text).then(function () {
          flash(t.copied);
          track("price_calc_share", { method: "copy", unit_mode: state.mode });
        }).catch(function () { window.prompt(t.share, text); });
      }
    });

    // ---- PDF ----
    var pdfAssets = null;
    function loadPdfAssets() {
      if (!pdfAssets) {
        pdfAssets = Promise.all([
          loadScript(ASSETS + "vendor/jspdf.umd.min.js"),
          loadScript(ASSETS + "vendor/qrcode.js"),
          fetchBase64(ASSETS + "fonts/NotoSans-Regular.ttf"),
          fetchBase64(ASSETS + "fonts/NotoSans-Bold.ttf"),
          fetchBase64(ASSETS + "price-comparator/pdf-icon.png").catch(function () { return null; })
        ]).then(function (r) { return { regular: r[2], bold: r[3], icon: r[4] }; });
        pdfAssets.catch(function () { pdfAssets = null; });
      }
      return pdfAssets;
    }

    function buildPdf(a) {
      var JsPDF = window.jspdf.jsPDF;
      var doc = new JsPDF({ unit: "mm", format: "a4", compress: true });
      doc.addFileToVFS("NotoSans-Regular.ttf", a.regular);
      doc.addFont("NotoSans-Regular.ttf", "NotoSans", "normal");
      doc.addFileToVFS("NotoSans-Bold.ttf", a.bold);
      doc.addFont("NotoSans-Bold.ttf", "NotoSans", "bold");
      doc.setProperties({ title: t.docTitle, creator: "fomichovapps.com" });

      var W = 210, M = 16, CW = W - 2 * M;
      var INK = [15, 23, 42], MUTED = [100, 116, 139], AMBER = [234, 179, 8],
        GREEN = [16, 185, 129], GREEN_BG = [236, 253, 245], RED = [220, 38, 38], LINE = [226, 232, 240];
      function font(style, size, color) {
        doc.setFont("NotoSans", style); doc.setFontSize(size);
        doc.setTextColor(color[0], color[1], color[2]);
      }

      // Header
      doc.setFillColor(AMBER[0], AMBER[1], AMBER[2]);
      doc.rect(0, 0, W, 5, "F");
      font("bold", 22, INK);
      doc.text(t.docTitle, M, 22);
      font("normal", 10.5, MUTED);
      var dateStr = new Intl.DateTimeFormat(LOCALES[lang] || "en-US",
        { year: "numeric", month: "long", day: "numeric" }).format(new Date());
      doc.text(t.modeLine[state.mode] + "  ·  " + dateStr, M, 29);

      var y = 38;
      // Insight box
      var ins = insightText();
      if (ins.title) {
        font("normal", 10.5, INK);
        var descLines = doc.splitTextToSize(ins.desc, CW - 12);
        var boxH = 12 + descLines.length * 5;
        var win = insight.classList.contains("is-win");
        var bc = win ? GREEN : [56, 189, 248], bg = win ? GREEN_BG : [240, 249, 255];
        doc.setFillColor(bg[0], bg[1], bg[2]); doc.setDrawColor(bc[0], bc[1], bc[2]); doc.setLineWidth(0.5);
        doc.roundedRect(M, y, CW, boxH, 3, 3, "FD");
        font("bold", 13, win ? [4, 120, 87] : [3, 105, 161]);
        doc.text(doc.splitTextToSize(ins.title, CW - 12)[0], M + 6, y + 8);
        font("normal", 10.5, INK);
        doc.text(descLines, M + 6, y + 14);
        y += boxH + 9;
      }

      // Table
      var cols = [
        { w: 9, title: "#" },
        { w: 50, title: t.colProduct },
        { w: 24, title: t.colPrice },
        { w: 28, title: t.amount[state.mode] },
        { w: 32, title: t.colUnit.replace("%u", t.perLong[state.mode]) },
        { w: 35, title: t.colDiff }
      ];
      function colX(i) { var x = M; for (var k = 0; k < i; k++) x += cols[k].w; return x; }
      font("bold", 9, MUTED);
      var headH = 0;
      cols.forEach(function (c, i) {
        var lines = doc.splitTextToSize(c.title, c.w - 3);
        headH = Math.max(headH, lines.length);
        doc.text(lines, colX(i) + 1.5, y);
      });
      y += (headH - 1) * 4 + 3;
      doc.setDrawColor(LINE[0], LINE[1], LINE[2]); doc.setLineWidth(0.4);
      doc.line(M, y, M + CW, y);

      rowsData().forEach(function (r) {
        font("normal", 10.5, INK);
        var nameLines = doc.splitTextToSize(r.name, cols[1].w - 4).slice(0, 2);
        var rowH = Math.max(11, 6 + nameLines.length * 5);
        if (r.best) {
          doc.setFillColor(GREEN_BG[0], GREEN_BG[1], GREEN_BG[2]);
          doc.rect(M, y + 0.3, CW, rowH - 0.6, "F");
          doc.setFillColor(GREEN[0], GREEN[1], GREEN[2]);
          doc.rect(M, y + 0.3, 1.2, rowH - 0.6, "F");
        }
        var ty = y + 7;
        font("normal", 10, MUTED); doc.text(String(r.n), colX(0) + 2.5, ty);
        font(r.best ? "bold" : "normal", 10.5, INK); doc.text(nameLines, colX(1) + 1.5, ty);
        font("normal", 10.5, INK);
        doc.text(r.price, colX(2) + 1.5, ty);
        doc.text(doc.splitTextToSize(r.amount, cols[3].w - 3)[0], colX(3) + 1.5, ty);
        font("bold", 10.5, INK); doc.text(r.unit, colX(4) + 1.5, ty);
        if (r.best) { font("bold", 10, [4, 120, 87]); } else { font("bold", 10.5, RED); }
        doc.text(doc.splitTextToSize(r.diff, cols[5].w - 3)[0], colX(5) + 1.5, ty);
        y += rowH;
        doc.setDrawColor(LINE[0], LINE[1], LINE[2]);
        doc.line(M, y, M + CW, y);
      });

      if (state.mode !== "pieces") {
        font("normal", 8.5, MUTED);
        doc.text(doc.splitTextToSize(t.kgNote, CW), M, y + 6);
      }

      // Ad block at the bottom of the page
      var playLink = withUtm(PLAY_URL, "fomichovapps_website", "pdf", campaign);
      var adH = 52, qrS = 34;
      var adY = Math.min(y + (state.mode !== "pieces" ? 20 : 14), 297 - 20 - adH);
      doc.setFillColor(254, 252, 232); doc.setDrawColor(AMBER[0], AMBER[1], AMBER[2]); doc.setLineWidth(0.6);
      doc.roundedRect(M, adY, CW, adH, 4, 4, "FD");
      var tx = M + 7;
      if (a.icon) {
        doc.addImage("data:image/png;base64," + a.icon, "PNG", M + 7, adY + 7, 16, 16);
        doc.link(M + 7, adY + 7, 16, 16, { url: playLink });
        tx = M + 28;
      }
      var textW = CW - (tx - M) - qrS - 12;
      font("bold", 13, INK);
      doc.text(doc.splitTextToSize(t.adTitle, textW), tx, adY + 11);
      font("normal", 9.5, [51, 65, 85]);
      var adLines = doc.splitTextToSize(t.adText, textW).slice(0, 4);
      doc.text(adLines, tx, adY + 18);
      var ly = adY + 18 + adLines.length * 4.3 + 4;
      font("bold", 10.5, [161, 98, 7]);
      doc.textWithLink(t.adLink, tx, ly, { url: playLink });
      var lw = doc.getTextWidth(t.adLink);
      doc.setDrawColor(161, 98, 7); doc.setLineWidth(0.3);
      doc.line(tx, ly + 0.8, tx + lw, ly + 0.8);

      // QR code to Google Play
      try {
        var qr = window.qrcode(0, "M");
        qr.addData(playLink);
        qr.make();
        var count = qr.getModuleCount(), cell = qrS / count;
        var qx = M + CW - qrS - 6, qy = adY + 5;
        doc.setFillColor(255, 255, 255);
        doc.rect(qx - 1.5, qy - 1.5, qrS + 3, qrS + 3, "F");
        doc.setFillColor(INK[0], INK[1], INK[2]);
        for (var r = 0; r < count; r++) {
          for (var c = 0; c < count; c++) {
            if (qr.isDark(r, c)) doc.rect(qx + c * cell, qy + r * cell, cell + 0.02, cell + 0.02, "F");
          }
        }
        doc.link(qx, qy, qrS, qrS, { url: playLink });
        font("normal", 7.5, MUTED);
        doc.text(t.qrCaption, qx + qrS / 2, qy + qrS + 5.5, { align: "center" });
      } catch (e) {}

      // Footer
      font("normal", 8.5, MUTED);
      doc.textWithLink(t.madeAt, M, adY + adH + 9, { url: pageUrl("pdf") });
      return doc;
    }

    pdfBtn.addEventListener("click", function () {
      if (!last || !last.ready) return;
      pdfBtn.disabled = true;
      pdfBtn.textContent = t.preparing;
      loadPdfAssets().then(function (a) {
        var doc = buildPdf(a);
        var d = new Date();
        var stamp = d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
        doc.save("price-comparison-" + stamp + ".pdf");
        track("price_calc_pdf", { unit_mode: state.mode, items: rowsData().length });
      }).catch(function () {
        flash(t.pdfError);
      }).then(function () {
        pdfBtn.textContent = t.pdf;
        pdfBtn.disabled = !(last && last.ready);
      });
    });

    render();

    if (fromLink) {
      track("price_calc_shared_open", { unit_mode: state.mode });
      var section = document.getElementById("calculator") || root;
      setTimeout(function () {
        if (section.scrollIntoView) section.scrollIntoView({ block: "start" });
      }, 50);
    }
  }

  function initGrams(root) {
    var lang = (document.documentElement.getAttribute("lang") || "en").slice(0, 2).toLowerCase();
    if (!GRAM_I18N[lang]) lang = "en";
    var t = GRAM_I18N[lang], units = I18N[lang].units;
    var locale = LOCALES[lang] || "en-US";
    var nf = new Intl.NumberFormat(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    var nfAmount = new Intl.NumberFormat(locale, { maximumFractionDigits: 3 });
    var mode = "weight", tracked = false;

    root.textContent = "";
    var modes = el("div", "pc-modes pc-modes-2");
    modes.setAttribute("role", "group");
    ["weight", "volume"].forEach(function (m) {
      var b = el("button", "pc-mode", t[m]);
      b.type = "button";
      b.setAttribute("data-mode", m);
      b.addEventListener("click", function () { mode = m; update(); });
      modes.appendChild(b);
    });
    var fields = el("div", "pc-fields");
    function field(value) {
      var wrap = el("label", "pc-field"), caption = el("span", "pc-label"), input = el("input", "pc-input");
      input.type = "text";
      input.value = value;
      input.autocomplete = "off";
      input.setAttribute("inputmode", "decimal");
      input.addEventListener("input", update);
      wrap.appendChild(caption);
      wrap.appendChild(input);
      fields.appendChild(wrap);
      return { caption: caption, input: input };
    }
    var price = field(""), amount = field("250");
    var total = el("p", "pc-total");
    total.setAttribute("aria-live", "polite");
    var sizes = el("div", "pc-sizes");
    [modes, fields, total, sizes].forEach(function (n) { root.appendChild(n); });

    function update() {
      modes.querySelectorAll(".pc-mode").forEach(function (b) {
        var on = b.getAttribute("data-mode") === mode;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      price.caption.textContent = t.price[mode];
      amount.caption.textContent = t.amount[mode];
      var unit = mode === "volume" ? units.ml : units.g;
      var perKg = parseNum(price.input.value), a = parseNum(amount.input.value);
      var ready = perKg > 0 && a > 0;
      total.classList.toggle("is-ready", ready);
      total.textContent = ready ? nfAmount.format(a) + " " + unit + " = " + nf.format(gramCost(perKg, a)) : t.hint;
      sizes.textContent = "";
      [100, 250, 500, 750].forEach(function (g) {
        var cell = el("div", "pc-size");
        cell.appendChild(el("span", "pc-size-amount", g + " " + unit));
        cell.appendChild(el("span", "pc-size-cost", perKg > 0 ? nf.format(gramCost(perKg, g)) : "–"));
        sizes.appendChild(cell);
      });
      if (ready && !tracked && typeof window.gtag === "function") {
        tracked = true;
        window.gtag("event", "price_calc_used", { page_language: lang, unit_mode: "grams_" + mode });
      }
    }
    update();
  }

  function start() {
    document.querySelectorAll("[data-price-calc]").forEach(init);
    document.querySelectorAll("[data-gram-calc]").forEach(initGrams);
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }

  // Exposed for tests only
  window.__priceCalc = { unitPrice: unitPrice, gramCost: gramCost, encodeState: encodeState, decodeState: decodeState };
})();
