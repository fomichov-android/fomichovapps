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
      kgNote: "Amounts under 15 are read as kg or L, e.g. 0.87 = 870 ml."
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
      kgNote: "Число менше 15 рахується як кг або л, наприклад 0,87 = 870 мл."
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
      kgNote: "Las cantidades menores de 15 se leen como kg o L, p. ej. 0,87 = 870 ml."
    }
  };

  var MAX_ITEMS = 5, MIN_ITEMS = 2;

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

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function init(root) {
    var lang = (document.documentElement.getAttribute("lang") || "en").slice(0, 2).toLowerCase();
    var t = I18N[lang] || I18N.en;
    var nf = new Intl.NumberFormat(lang === "uk" ? "uk-UA" : lang === "es" ? "es-ES" : "en-US",
      { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    var state = { mode: "weight", items: [], nextId: 1 };
    var tracked = false;

    function newItem() { return { id: state.nextId++, name: "", price: "", amount: "" }; }
    state.items.push(newItem(), newItem());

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
        fields.appendChild(makeInput("pc-price", item.price, t.price, "decimal",
          function (v) { item.price = v; }));
        fields.appendChild(makeInput("pc-amount", item.amount, t.amount[state.mode],
          state.mode === "pieces" ? "numeric" : "decimal", function (v) { item.amount = v; }));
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

      var rows = list.querySelectorAll(".pc-row");
      calc.forEach(function (up, idx) {
        var row = rows[idx];
        if (!row) return;
        var res = row.querySelector(".pc-result");
        res.textContent = "";
        row.classList.remove("is-best");
        if (up == null) return;
        res.appendChild(el("span", "pc-unit", nf.format(up) + " " + t.per[state.mode]));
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

    render();
  }

  function start() {
    document.querySelectorAll("[data-price-calc]").forEach(init);
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }

  // Exposed for tests only
  window.__priceCalc = { unitPrice: unitPrice };
})();
