/**
 * Online 1D cutting calculator for the Linear Cutting pages: <div data-linear-calc>.
 * The page only reads the form and draws the answer: the plan is computed on the server (Cloudflare Worker linear-cut-calc).
 * All lengths are kept in millimetres; the unit only changes input and output. Part names never leave the browser.
 */
(function () {
  "use strict";

  var T = {
    en: { units: "Units", bar: "Bar length", kerf: "Blade kerf", trim: "Bar end trim", parts: "Parts to cut", len: "Length", qty: "Qty", name: "Name (optional)", addPart: "+ Add part", offs: "Offcuts you already have", addOff: "+ Add offcut", del: "Remove row", clear: "Clear", print: "Print / save as PDF", copy: "Copy plan", copied: "Copied", bars: "Bars needed", offUsed: "Offcuts used", yield: "Material in parts", left: "Left over in total", plan: "Cutting plan", rest: "left", offcut: "offcut", trimS: "trim", kerfS: "kerf", empty: "Enter a bar length and at least one part.", bad: "Check the highlighted values.", long: "Too long for the bar with this trim:", many: "The online calculator handles up to 2,000 parts at once.", sum: "Parts", calc: "Calculating…", fail: "The calculation server did not answer. Check the connection and try again.", retry: "Try again", cmp: "Optimal algorithm in the app", wait: "Checking whether it can do better…", less: "needs fewer bars for this order", same: "needs the same number of bars for this order", hint: "The full cutting plan with this result is in the Linear Cutting app, Premium.", hintSame: "In the app you can also cut at 45°, keep bars and offcuts in stock, and import parts from Excel.", get: "Open on Google Play" },
    uk: { units: "Одиниці", bar: "Довжина заготовки", kerf: "Товщина різу", trim: "Торцювання краю", parts: "Деталі", len: "Довжина", qty: "Кількість", name: "Назва (необов’язково)", addPart: "+ Додати деталь", offs: "Залишки, які вже є", addOff: "+ Додати залишок", del: "Прибрати рядок", clear: "Очистити", print: "Друк / зберегти PDF", copy: "Копіювати план", copied: "Скопійовано", bars: "Потрібно заготовок", offUsed: "Використано залишків", yield: "Матеріалу в деталях", left: "Усього залишиться", plan: "Карта розкрою", rest: "залишок", offcut: "залишок зі складу", trimS: "торцювання", kerfS: "різ", empty: "Введіть довжину заготовки й хоча б одну деталь.", bad: "Перевірте виділені значення.", long: "Не вміщається в заготовку з таким торцюванням:", many: "Онлайн-калькулятор рахує до 2000 деталей за раз.", sum: "Деталі", calc: "Рахую…", fail: "Сервер розрахунку не відповів. Перевірте з’єднання та спробуйте ще раз.", retry: "Спробувати ще раз", cmp: "Оптимальний алгоритм у застосунку", wait: "Перевіряю, чи можна краще…", less: "потрібно менше заготовок на це замовлення", same: "потрібно стільки ж заготовок на це замовлення", hint: "Повна карта розкрою з таким результатом є в застосунку Linear Cutting, у Premium.", hintSame: "У застосунку також є різи під 45°, склад заготовок і залишків та імпорт деталей з Excel.", get: "Відкрити в Google Play" },
    es: { units: "Unidades", bar: "Largo de la barra", kerf: "Grosor de disco", trim: "Saneado de borde", parts: "Piezas a cortar", len: "Largo", qty: "Cantidad", name: "Nombre (opcional)", addPart: "+ Añadir pieza", offs: "Retales que ya tienes", addOff: "+ Añadir retal", del: "Quitar fila", clear: "Limpiar", print: "Imprimir / guardar PDF", copy: "Copiar plan", copied: "Copiado", bars: "Barras necesarias", offUsed: "Retales usados", yield: "Material en piezas", left: "Sobrante total", plan: "Plano de corte", rest: "sobran", offcut: "retal", trimS: "saneado", kerfS: "disco", empty: "Indica el largo de la barra y al menos una pieza.", bad: "Revisa los valores marcados.", long: "No cabe en la barra con este saneado:", many: "La calculadora online admite hasta 2000 piezas a la vez.", sum: "Piezas", calc: "Calculando…", fail: "El servidor de cálculo no respondió. Revisa la conexión e inténtalo de nuevo.", retry: "Reintentar", cmp: "Algoritmo Óptimo de la app", wait: "Comprobando si se puede mejorar…", less: "necesita menos barras para este pedido", same: "necesita las mismas barras para este pedido", hint: "El plano de corte completo con este resultado está en la app Linear Cutting, en Premium.", hintSame: "En la app también tienes cortes a 45°, almacén de barras y retales e importación de piezas desde Excel.", get: "Abrir en Google Play" },
    pt: { units: "Unidades", bar: "Comprimento da barra", kerf: "Espessura da serra", trim: "Refilo inicial", parts: "Peças a cortar", len: "Comprimento", qty: "Quantidade", name: "Nome (opcional)", addPart: "+ Adicionar peça", offs: "Retalhos que você já tem", addOff: "+ Adicionar retalho", del: "Remover linha", clear: "Limpar", print: "Imprimir / salvar PDF", copy: "Copiar plano", copied: "Copiado", bars: "Barras necessárias", offUsed: "Retalhos usados", yield: "Material nas peças", left: "Sobra total", plan: "Plano de corte", rest: "sobra", offcut: "retalho", trimS: "refilo", kerfS: "serra", empty: "Informe o comprimento da barra e pelo menos uma peça.", bad: "Confira os valores destacados.", long: "Não cabe na barra com este refilo:", many: "A calculadora online aceita até 2000 peças por vez.", sum: "Peças", calc: "Calculando…", fail: "O servidor de cálculo não respondeu. Verifique a conexão e tente de novo.", retry: "Tentar de novo", cmp: "Algoritmo Otimizado do app", wait: "Verificando se dá para melhorar…", less: "precisa de menos barras para este pedido", same: "precisa do mesmo número de barras para este pedido", hint: "O plano de corte completo com esse resultado está no app Linear Cutting, no Premium.", hintSame: "No app você também tem cortes a 45°, estoque de barras e retalhos e importação de peças do Excel.", get: "Abrir no Google Play" },
    de: { units: "Einheit", bar: "Stangenlänge", kerf: "Schnittfuge", trim: "Anschnitt", parts: "Zuschnitte", len: "Länge", qty: "Anzahl", name: "Name (optional)", addPart: "+ Teil hinzufügen", offs: "Vorhandene Reststücke", addOff: "+ Reststück hinzufügen", del: "Zeile entfernen", clear: "Leeren", print: "Drucken / als PDF speichern", copy: "Plan kopieren", copied: "Kopiert", bars: "Benötigte Stangen", offUsed: "Verwendete Reststücke", yield: "Material in Teilen", left: "Rest insgesamt", plan: "Schnittplan", rest: "Rest", offcut: "Reststück", trimS: "Anschnitt", kerfS: "Schnittfuge", empty: "Geben Sie die Stangenlänge und mindestens ein Teil ein.", bad: "Prüfen Sie die markierten Werte.", long: "Zu lang für die Stange mit diesem Anschnitt:", many: "Der Online-Rechner verarbeitet bis zu 2000 Teile auf einmal.", sum: "Teile", calc: "Wird berechnet…", fail: "Der Rechenserver hat nicht geantwortet. Prüfen Sie die Verbindung und versuchen Sie es erneut.", retry: "Erneut versuchen", cmp: "Optimaler Algorithmus in der App", wait: "Prüfe, ob es besser geht…", less: "braucht weniger Stangen für diesen Auftrag", same: "braucht gleich viele Stangen für diesen Auftrag", hint: "Den vollständigen Schnittplan mit diesem Ergebnis gibt es in der App Linear Cutting, in Premium.", hintSame: "Die App kann außerdem 45°-Schnitte, ein Lager für Stangen und Reststücke und den Import von Teilen aus Excel.", get: "Bei Google Play öffnen" },
    fr: { units: "Unités", bar: "Longueur de barre", kerf: "Trait de scie", trim: "Affranchissement", parts: "Pièces à couper", len: "Longueur", qty: "Quantité", name: "Nom (facultatif)", addPart: "+ Ajouter une pièce", offs: "Chutes déjà en stock", addOff: "+ Ajouter une chute", del: "Supprimer la ligne", clear: "Effacer", print: "Imprimer / enregistrer en PDF", copy: "Copier le plan", copied: "Copié", bars: "Barres nécessaires", offUsed: "Chutes utilisées", yield: "Matière dans les pièces", left: "Reste total", plan: "Plan de découpe", rest: "reste", offcut: "chute", trimS: "affranchissement", kerfS: "trait de scie", empty: "Indiquez la longueur de barre et au moins une pièce.", bad: "Vérifiez les valeurs signalées.", long: "Trop long pour la barre avec cet affranchissement :", many: "Le calculateur en ligne accepte jusqu'à 2000 pièces à la fois.", sum: "Pièces", calc: "Calcul en cours…", fail: "Le serveur de calcul n'a pas répondu. Vérifiez la connexion et réessayez.", retry: "Réessayer", cmp: "Algorithme Optimal de l'application", wait: "Recherche d'un meilleur résultat…", less: "demande moins de barres pour cette commande", same: "demande autant de barres pour cette commande", hint: "Le plan de découpe complet avec ce résultat se trouve dans l'application Linear Cutting, en Premium.", hintSame: "L'application gère aussi les coupes à 45°, le stock de barres et de chutes et l'import des pièces depuis Excel.", get: "Ouvrir dans Google Play" },
    pl: { units: "Jednostki", bar: "Długość sztangi", kerf: "Rzaz piły", trim: "Przycięcie czoła", parts: "Elementy do cięcia", len: "Długość", qty: "Ilość", name: "Nazwa (opcjonalnie)", addPart: "+ Dodaj element", offs: "Odpady, które już masz", addOff: "+ Dodaj odpad", del: "Usuń wiersz", clear: "Wyczyść", print: "Drukuj / zapisz PDF", copy: "Kopiuj plan", copied: "Skopiowano", bars: "Potrzebne sztangi", offUsed: "Użyte odpady", yield: "Materiał w elementach", left: "Łącznie zostaje", plan: "Plan cięcia", rest: "zostaje", offcut: "odpad", trimS: "przycięcie", kerfS: "rzaz", empty: "Podaj długość sztangi i co najmniej jeden element.", bad: "Sprawdź zaznaczone wartości.", long: "Nie mieści się w sztandze przy tym przycięciu:", many: "Kalkulator online liczy do 2000 elementów naraz.", sum: "Elementy", calc: "Obliczam…", fail: "Serwer obliczeń nie odpowiedział. Sprawdź połączenie i spróbuj ponownie.", retry: "Spróbuj ponownie", cmp: "Algorytm optymalny w aplikacji", wait: "Sprawdzam, czy da się lepiej…", less: "potrzebuje mniej sztang na to zamówienie", same: "potrzebuje tyle samo sztang na to zamówienie", hint: "Pełny plan cięcia z tym wynikiem jest w aplikacji Linear Cutting, w Premium.", hintSame: "W aplikacji są też cięcia pod kątem 45°, magazyn sztang i odpadów oraz import elementów z Excela.", get: "Otwórz w Google Play" },
    tr: { units: "Birim", bar: "Boy uzunluğu", kerf: "Testere payı", trim: "Uç temizleme", parts: "Kesilecek parçalar", len: "Uzunluk", qty: "Adet", name: "Ad (isteğe bağlı)", addPart: "+ Parça ekle", offs: "Elinizdeki artan parçalar", addOff: "+ Artan parça ekle", del: "Satırı kaldır", clear: "Temizle", print: "Yazdır / PDF kaydet", copy: "Planı kopyala", copied: "Kopyalandı", bars: "Gereken boy", offUsed: "Kullanılan artan parça", yield: "Parçalardaki malzeme", left: "Toplam artan", plan: "Kesim planı", rest: "artan", offcut: "artan parça", trimS: "uç temizleme", kerfS: "testere payı", empty: "Boy uzunluğunu ve en az bir parçayı girin.", bad: "İşaretli değerleri kontrol edin.", long: "Bu uç temizleme payıyla boya sığmıyor:", many: "Online hesaplayıcı tek seferde en fazla 2000 parça hesaplar.", sum: "Parçalar", calc: "Hesaplanıyor…", fail: "Hesaplama sunucusu yanıt vermedi. Bağlantıyı kontrol edip yeniden deneyin.", retry: "Yeniden dene", cmp: "Uygulamadaki Optimal algoritma", wait: "Daha iyisi var mı diye bakılıyor…", less: "bu sipariş için daha az boy gerekir", same: "bu sipariş için aynı sayıda boy gerekir", hint: "Bu sonucu veren tam kesim planı Linear Cutting uygulamasında, Premium'dadır.", hintSame: "Uygulamada ayrıca 45° kesim, boy ve artan parça stoğu ve Excel'den parça aktarma vardır.", get: "Google Play'de aç" }
  };

  var MM = { mm: 1, cm: 10, m: 1000, in: 25.4 };
  var DIG = { mm: 1, cm: 2, m: 4, in: 3 };
  var UK_UNIT = { mm: "мм", cm: "см", m: "м", in: "дюйм" };
  var MAX_PARTS = 2000, MAX_ROWS = 200, KEY = "fomichov_linear_calc";
  var API = "https://linear-cut-calc.fomichov-developer.workers.dev";
  // the server checks the Optimal algorithm in short portions; large orders stop here with the best found so far
  var MAX_PORTIONS = 60;

  // ---------- numbers ----------

  /** Text to millimetres. Accepts 2400, 2 400, 2,5, 23 1/2. Returns null when it is not a length. */
  function parse(txt, unit) {
    var s = String(txt).trim().replace(/[\u00a0\u202f]/g, " ").replace(/["″]$/, "").trim();
    var m = /^(?:(\d+) +)?(\d+)\/(\d+)$/.exec(s);
    if (m) return +m[3] ? ((+m[1] || 0) + m[2] / m[3]) * MM[unit] : null;
    if (/^\d{1,3}( \d{3})+([.,]\d+)?$/.test(s)) s = s.replace(/ /g, "");
    // nobody cuts to a thousandth of a millimetre: 6,000 and 6.000 mm mean six thousand
    if (unit === "mm" && /^[1-9]\d{0,2}[.,]\d{3}$/.test(s)) s = s.replace(/[.,]/, "");
    if (!/^\d*[.,]?\d+$|^\d+[.,]$/.test(s)) return null;
    return parseFloat(s.replace(",", ".")) * MM[unit];
  }

  function unitName(unit, lang) { return lang === "uk" ? UK_UNIT[unit] : unit; }

  function toInput(mm, unit) { return String(+(mm / MM[unit]).toFixed(DIG[unit])); }

  /** Leftovers are rounded down, so the plan never promises more material than there is. */
  function show(mm, unit, lang, down) {
    var f = Math.pow(10, DIG[unit]), v = mm / MM[unit];
    v = down ? Math.floor(v * f + 1e-6) / f : Math.round(v * f) / f;
    return v.toLocaleString(lang, { maximumFractionDigits: DIG[unit] }) + (unit === "in" ? "″" : " " + unitName(unit, lang));
  }

  // ---------- server ----------

  function post(path, body, signal) {
    // text/plain needs no preflight request
    return fetch(API + path, { method: "POST", headers: { "Content-Type": "text/plain" }, body: JSON.stringify(body), signal: signal, credentials: "omit", referrerPolicy: "no-referrer" })
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); });
  }

  /** How many bars fewer the app's Optimal algorithm needs. */
  function askLess(task, signal, next, n) {
    var body = next ? Object.assign({ next: next }, task) : task;
    return post("/compare", body, signal).then(function (r) {
      return r.done || n >= MAX_PORTIONS ? r.less : askLess(task, signal, r.next, n + 1);
    });
  }

  // ---------- page ----------

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function init(root) {
    var lang = (document.documentElement.lang || "en").split("-")[0].toLowerCase();
    var t = T[lang] || T.en;
    if (!T[lang]) lang = "en";
    var inches = lang === "en" && /^en-US$/i.test(navigator.language || "");
    var st = load() || example();
    var result = null, tracked = false, touched = false, timer = 0, ctl = null;

    function row(txt, qty, name) { return { txt: txt, qty: qty, name: name || "" }; }
    function example() {
      return inches
        ? { unit: "in", bar: "240", kerf: "1/8", trim: "0", parts: [row("96", "4"), row("84", "4"), row("54", "4")], offs: [] }
        : { unit: "mm", bar: "6000", kerf: "3", trim: "0", parts: [row("2400", "4"), row("2200", "4"), row("1350", "4")], offs: [] };
    }
    function load() {
      try {
        var s = JSON.parse(localStorage.getItem(KEY));
        var ok = s && MM[s.unit] && [s.bar, s.kerf, s.trim].every(function (x) { return typeof x === "string"; });
        [s.parts, s.offs].forEach(function (list) {
          ok = ok && Array.isArray(list) && list.every(function (r) { return r && typeof r.txt === "string" && typeof r.qty === "string"; });
        });
        return ok && s.parts.length && s.parts.length <= MAX_ROWS && s.offs.length <= MAX_ROWS ? s : null;
      } catch (e) { return null; }
    }
    function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }

    root.textContent = "";
    var form = el("div", "lc-form"), out = el("div", "lc-out");
    out.setAttribute("aria-live", "polite");
    root.appendChild(form);
    root.appendChild(out);

    function input(value, label, onInput, numeric) {
      var i = el("input", "lc-input");
      i.type = "text";
      i.value = value;
      i.autocomplete = "off";
      // fractions such as 23 1/2 need a full keyboard
      if (numeric) i.inputMode = numeric === "qty" ? "numeric" : st.unit === "in" ? "text" : "decimal";
      i.setAttribute("aria-label", label);
      i.addEventListener("input", function () { touched = true; onInput(i.value); recalc(500); });
      return i;
    }

    function field(key, label) {
      var w = el("label", "lc-field");
      w.appendChild(el("span", "lc-label", label + ", " + unitName(st.unit, lang)));
      var i = input(st[key], label, function (v) { st[key] = v; }, "len");
      i.dataset.f = key;
      w.appendChild(i);
      return w;
    }

    function rows(list, title, addLabel, isPart) {
      var box = el("fieldset", "lc-rows" + (isPart ? " has-name" : ""));
      box.appendChild(el("legend", "lc-legend", title));
      if (list.length) {
        var head = el("div", "lc-row lc-head");
        head.setAttribute("aria-hidden", "true");
        head.appendChild(el("span", "", t.len + ", " + unitName(st.unit, lang)));
        head.appendChild(el("span", "", t.qty));
        if (isPart) head.appendChild(el("span", "lc-name", t.name));
        head.appendChild(el("span"));
        box.appendChild(head);
      }
      list.forEach(function (r, n) {
        var line = el("div", "lc-row"), id = (isPart ? "p" : "o") + n;
        var a = input(r.txt, t.len + " " + (n + 1), function (v) { r.txt = v; }, "len");
        var b = input(r.qty, t.qty + " " + (n + 1), function (v) { r.qty = v; }, "qty");
        a.dataset.f = id + "l";
        b.dataset.f = id + "q";
        line.appendChild(a);
        line.appendChild(b);
        if (isPart) {
          var c = input(r.name || "", t.name + " " + (n + 1), function (v) { r.name = v; });
          c.maxLength = 40;
          c.placeholder = t.name;
          c.classList.add("lc-name");
          line.appendChild(c);
        }
        var d = el("button", "lc-del", "×");
        d.type = "button";
        d.setAttribute("aria-label", t.del + " " + (n + 1));
        d.addEventListener("click", function () {
          touched = true;
          list.splice(n, 1);
          if (isPart && !list.length) list.push(row("", "1"));
          render();
        });
        line.appendChild(d);
        box.appendChild(line);
      });
      var add = el("button", "lc-btn", addLabel);
      add.type = "button";
      add.disabled = list.length >= MAX_ROWS;
      add.addEventListener("click", function () {
        list.push(row("", "1"));
        render();
        form.querySelector('[data-f="' + (isPart ? "p" : "o") + (list.length - 1) + 'l"]').focus();
      });
      box.appendChild(add);
      return box;
    }

    function setUnit(u) {
      var from = st.unit;
      function conv(txt) { var mm = parse(txt, from); return mm == null ? txt : toInput(mm, u); }
      ["bar", "kerf", "trim"].forEach(function (k) { st[k] = conv(st[k]); });
      st.parts.concat(st.offs).forEach(function (r) { r.txt = conv(r.txt); });
      st.unit = u;
      render();
    }

    function render() {
      form.textContent = "";
      var units = el("div", "lc-units");
      units.setAttribute("role", "group");
      units.setAttribute("aria-label", t.units);
      Object.keys(MM).forEach(function (u) {
        var b = el("button", "lc-unit" + (u === st.unit ? " is-active" : ""), unitName(u, lang));
        b.type = "button";
        b.setAttribute("aria-pressed", u === st.unit ? "true" : "false");
        b.addEventListener("click", function () { if (u !== st.unit) setUnit(u); });
        units.appendChild(b);
      });
      form.appendChild(units);
      var top = el("div", "lc-top");
      top.appendChild(field("bar", t.bar));
      top.appendChild(field("kerf", t.kerf));
      top.appendChild(field("trim", t.trim));
      form.appendChild(top);
      form.appendChild(rows(st.parts, t.parts, t.addPart, true));
      form.appendChild(rows(st.offs, t.offs, t.addOff, false));
      var clear = el("button", "lc-btn lc-clear", t.clear);
      clear.type = "button";
      clear.addEventListener("click", function () { st.parts = [row("", "1")]; st.offs = []; render(); });
      form.appendChild(clear);
      recalc(0);
    }

    /** Reads the form, marks wrong fields, returns the task or null. */
    function read() {
      var bad = false;
      function mark(f, wrong) {
        var i = form.querySelector('[data-f="' + f + '"]');
        i.classList.toggle("is-bad", wrong);
        i.setAttribute("aria-invalid", wrong ? "true" : "false");
        bad = bad || wrong;
      }
      function len(f, txt, zero) {
        var v = txt.trim() === "" && zero ? 0 : parse(txt, st.unit);
        var wrong = v == null || (!zero && v < 1) || v > 1e6;
        mark(f, wrong && txt.trim() !== "");
        return wrong ? null : v;
      }
      function list(src, pre) {
        var res = [];
        src.forEach(function (r, n) {
          var mm = len(pre + n + "l", r.txt, false), q = r.qty.trim(), ok = /^\d{1,6}$/.test(q);
          mark(pre + n + "q", q !== "" && !ok);
          if (mm != null && ok && +q > 0) res.push({ mm: mm, qty: +q, i: n, name: (r.name || "").trim() });
        });
        return res;
      }
      var o = { bar: len("bar", st.bar, false), kerf: len("kerf", st.kerf, true), trim: len("trim", st.trim, true), parts: list(st.parts, "p"), offs: list(st.offs, "o") };
      if (bad) return { error: t.bad };
      if (o.bar == null || !o.parts.length) return { error: t.empty };
      if (total(o.parts) > MAX_PARTS || total(o.offs) > MAX_PARTS) return { error: t.many };
      return o;
    }
    function total(list) { return list.reduce(function (s, p) { return s + p.qty; }, 0); }

    /** Checks the form at once and asks the server after a pause in typing. */
    function recalc(delay) {
      save();
      clearTimeout(timer);
      if (ctl) ctl.abort();
      var o = read();
      result = null;
      if (o.error) { message(o.error); return; }
      if (out.querySelector(".lc-plan")) out.classList.add("is-old");
      else message(t.calc);
      timer = setTimeout(function () { ask(o); }, delay);
    }

    function message(text, bad) {
      out.classList.remove("is-old");
      out.textContent = "";
      out.appendChild(el("p", "lc-msg" + (bad ? " is-bad" : ""), text));
    }

    function ask(o) {
      var my = ctl = new AbortController(), late = setTimeout(function () { my.timedOut = true; my.abort(); }, 15000);
      function pairs(list) { return list.map(function (p) { return [p.mm, p.qty]; }); }
      var task = { bar: o.bar, kerf: o.kerf, trim: o.trim, parts: pairs(o.parts), offs: pairs(o.offs) };
      post("/", task, my.signal).then(function (r) {
        clearTimeout(late);
        if (my !== ctl) return;
        if (r.long) {
          message(t.long + " " + r.long.map(function (i) { return show(o.parts[i].mm, st.unit, lang); }).join(", "), true);
          return;
        }
        r.o = o;
        r.groups = r.plan.map(function (g) {
          return { n: g.n, bar: { len: g.len, off: g.off, rest: g.rest, items: g.items.map(function (i) { return o.parts[i]; }) } };
        });
        result = r;
        draw();
        track();
        var tease = out.querySelector(".lc-tease");
        // without this answer the plan stays useful, so the block is only reduced to the link
        askLess(task, my.signal, null, 1).then(function (n) { if (my === ctl) teaser(tease, n); }, function () { if (my === ctl) teaser(tease, null); });
      }).catch(function () {
        clearTimeout(late);
        if (my !== ctl || (my.signal.aborted && !my.timedOut)) return;
        message(t.fail, true);
        var again = el("button", "lc-btn", t.retry);
        again.type = "button";
        again.addEventListener("click", function () { recalc(0); });
        out.appendChild(again);
      });
    }

    function draw() {
      out.classList.remove("is-old");
      out.textContent = "";
      out.appendChild(plan(result));
      var act = el("div", "lc-actions");
      var pr = el("button", "lc-btn", t.print), cp = el("button", "lc-btn", t.copy);
      pr.type = cp.type = "button";
      pr.addEventListener("click", function () { if (result) { event("linear_calc_print"); printPlan(); } });
      cp.addEventListener("click", function () { if (result) { event("linear_calc_copy"); copyPlan(cp); } });
      act.appendChild(pr);
      act.appendChild(cp);
      var tease = el("div", "lc-tease");
      teaser(tease);
      out.querySelector(".lc-facts").after(tease);
      out.appendChild(act);
    }

    /** What the app's Optimal algorithm would save. n: bars, null when unknown, undefined while the server is counting. */
    function teaser(box, n) {
      box.textContent = "";
      var text = el("div"), p = el("p", "lc-tease-title", t.cmp);
      text.appendChild(p);
      if (n > 0) {
        box.classList.add("is-less");
        var v = el("p", "lc-tease-n");
        v.appendChild(el("strong", "", "−" + n + " × " + show(result.o.bar, st.unit, lang)));
        v.appendChild(document.createTextNode(" " + t.less));
        text.appendChild(v);
      } else if (n !== null) text.appendChild(el("p", "", n === 0 ? t.same : t.wait));
      if (n !== undefined) text.appendChild(el("p", "lc-tease-hint", n > 0 ? t.hint : t.hintSame));
      box.appendChild(text);
      var a = el("a", "lc-tease-btn", t.get), page = document.querySelector("main .js-gp-link");
      a.href = page ? page.href : "https://play.google.com/store/apps/details?id=com.gmail.fomichov.m.linearcutting";
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.addEventListener("click", function () {
        event("google_play_click", { app_id: "com.gmail.fomichov.m.linearcutting", page_path: location.pathname, link_url: a.href, place: "linear_calc", bars_saved: n || 0 });
      });
      box.appendChild(a);
    }

    function facts(res) {
      var f = [[t.bars, res.bars + " × " + show(res.o.bar, st.unit, lang)]];
      if (res.o.offs.length) f.push([t.offUsed, String(res.offs)]);
      f.push([t.yield, res.used.toLocaleString(lang, { style: "percent", maximumFractionDigits: 1 })]);
      f.push([t.left, show(res.left, st.unit, lang, true)]);
      return f;
    }

    function plan(res) {
      var box = el("div", "lc-plan"), dl = el("dl", "lc-facts");
      facts(res).forEach(function (f) {
        var d = el("div");
        d.appendChild(el("dt", "", f[0]));
        d.appendChild(el("dd", "", f[1]));
        dl.appendChild(d);
      });
      box.appendChild(dl);
      box.appendChild(el("h3", "lc-h3", t.plan));
      res.groups.forEach(function (g) {
        var b = g.bar, card = el("div", "lc-bar"), h = el("div", "lc-bar-head");
        h.appendChild(el("strong", "", g.n + " × " + show(b.len, st.unit, lang) + (b.off ? " · " + t.offcut : "")));
        h.appendChild(el("span", "", t.rest + " " + show(b.rest, st.unit, lang, true)));
        card.appendChild(h);
        var strip = el("div", "lc-strip");
        strip.setAttribute("aria-hidden", "true");
        function seg(mm, cls, text) {
          if (mm <= 0) return;
          var s = el("div", cls, mm / b.len > 0.09 ? text : "");
          s.style.width = mm / b.len * 100 + "%";
          strip.appendChild(s);
        }
        seg(res.o.trim, "lc-trim", "");
        b.items.forEach(function (p) {
          seg(p.mm, "lc-seg lc-c" + p.i % 6, toInput(p.mm, st.unit));
          seg(res.o.kerf, "lc-kerf", "");
        });
        seg(b.rest, "lc-rest", "");
        card.appendChild(strip);
        card.appendChild(el("p", "lc-list", listText(b)));
        box.appendChild(card);
      });
      return box;
    }

    /** 2 × 2400 mm (post) + 1 × 1150 mm */
    function listText(b) {
      var seen = [], n = {};
      b.items.forEach(function (p) { if (!n[p.i]) { n[p.i] = 0; seen.push(p); } n[p.i]++; });
      return seen.map(function (p) { return n[p.i] + " × " + show(p.mm, st.unit, lang) + (p.name ? " (" + p.name + ")" : ""); }).join(" + ");
    }

    function settings() {
      return t.kerfS + " " + show(result.o.kerf, st.unit, lang) + " · " + t.trimS + " " + show(result.o.trim, st.unit, lang);
    }

    function copyPlan(btn) {
      var lines = facts(result).map(function (f) { return f[0] + ": " + f[1]; });
      lines.push(settings(), "", t.plan + ":");
      result.groups.forEach(function (g) {
        lines.push(g.n + " × " + show(g.bar.len, st.unit, lang) + (g.bar.off ? " (" + t.offcut + ")" : "") + ": " + listText(g.bar) + ", " + t.rest + " " + show(g.bar.rest, st.unit, lang, true));
      });
      lines.push("", location.origin + location.pathname);
      var text = lines.join("\n");
      function done() { btn.textContent = t.copied; setTimeout(function () { btn.textContent = t.copy; }, 2000); }
      function old() {
        var a = el("textarea");
        a.value = text;
        a.style.cssText = "position:fixed;opacity:0";
        document.body.appendChild(a);
        a.select();
        if (document.execCommand("copy")) done();
        a.remove();
      }
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, old);
      else old();
    }

    function printPlan() {
      var old = document.getElementById("lc-print");
      if (old) old.remove();
      var p = el("div");
      p.id = "lc-print";
      p.appendChild(el("h1", "", t.plan));
      p.appendChild(el("p", "", new Date().toLocaleDateString(lang) + " · " + settings()));
      p.appendChild(el("p", "", t.sum + ": " + result.o.parts.map(function (x) { return x.qty + " × " + show(x.mm, st.unit, lang) + (x.name ? " (" + x.name + ")" : ""); }).join(", ")));
      p.appendChild(plan(result));
      p.appendChild(el("p", "lc-print-src", "Linear Cutting · " + location.origin + location.pathname));
      document.body.appendChild(p);
      document.body.classList.add("lc-printing");
      window.addEventListener("afterprint", function () { document.body.classList.remove("lc-printing"); p.remove(); }, { once: true });
      window.print();
    }

    function event(name, more) {
      if (typeof window.gtag === "function") window.gtag("event", name, Object.assign({ page_language: lang, unit_mode: st.unit }, more));
    }
    function track() { if (touched && !tracked) { tracked = true; event("linear_calc_used"); } }

    render();
  }

  if (typeof module !== "undefined") { module.exports = { parse: parse, T: T }; return; }
  function start() { document.querySelectorAll("[data-linear-calc]").forEach(init); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
