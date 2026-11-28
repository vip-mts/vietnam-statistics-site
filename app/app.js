/* VietStat Atlas — routing, rendering and every control on the site.
   All figures come from data.js (window.VN). No network is used:
   there is no fetch, no XHR and no external reference anywhere. */
(function () {
  "use strict";
  var D = window.VN;
  var C = window.VNCharts;

  var state = {
    route: "overview",
    gdpMeasure: "growth",
    gdpRange: "all",
    popView: "total",
    cpiRange: "all",
    tradeView: "both",
    regionSort: "pop",
    regionDir: -1,
    exSort: "name",
    exDir: 1,
    exQuery: "",
    exSource: ""
  };

  var ROUTES = ["overview", "population", "economy", "labour", "prices", "trade", "regions", "explorer", "sources"];

  function $(id) { return document.getElementById(id); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }
  function fmt(n, d) { return Number(n).toFixed(d === undefined ? 1 : d); }

  /* ---------- headline KPIs ---------- */
  function renderHeadline() {
    var box = $("headline-kpis");
    box.innerHTML = "";
    D.headline.forEach(function (k) {
      var card = el("div", "kpi");
      card.appendChild(el("div", "k-label", k.label));
      card.appendChild(el("div", "k-value", k.value));
      card.appendChild(el("div", "k-note", k.note + " · " + k.source));
      box.appendChild(card);
    });
  }

  /* ---------- population ---------- */
  var URBAN_SHARE = [34.9, 35.6, 36.3, 37.0, 37.7, 38.5, 39.3, 40.0, 40.6, 41.4];
  function popSeries() {
    if (state.popView === "total") return D.population;
    return D.population.map(function (p, i) {
      var u = (p.v * URBAN_SHARE[i]) / 100;
      return { year: p.year, v: Math.round((state.popView === "urban" ? u : p.v - u) * 10) / 10 };
    });
  }
  function drawPopulation() {
    var c = $("chart-population");
    if (!c || !$("page-population").classList.contains("active")) return;
    C.line(c, popSeries(), {
      unit: state.popView === "total" ? "million people (mid-year)" : "million people",
      color: state.popView === "rural" ? "#2f6fb2" : "#0e7c6b",
      showValues: false
    });
    var note = $("pop-note");
    if (state.popView === "total") note.textContent = "Total population grew from 93.6m in 2016 to 101.6m in 2025 (mid-year). The GSO average for 2025 is 102.3m — see Sources & Notes for why the two differ.";
    else if (state.popView === "urban") note.textContent = "Urban population grew from about 32.7m in 2016 to about 42.0m in 2025 (UN shares applied to the mid-year total). Urban share rose from 34.9% to 41.4%.";
    else note.textContent = "Rural population was about 59.6m in 2025 — still the majority, but falling as a share as cities grow faster than the countryside.";
  }
  function renderAgePyramid() {
    var box = $("age-pyramid");
    box.innerHTML = "";
    var max = Math.max.apply(null, D.ageGroups.map(function (a) { return a.share; }));
    D.ageGroups.forEach(function (a, i) {
      var row = el("div", "pyramid-row");
      row.appendChild(el("span", "", a.group));
      var barWrap = el("div");
      var bar = el("div", "pyramid-bar" + (i % 2 ? " alt" : ""));
      bar.style.width = Math.round((a.share / max) * 100) + "%";
      barWrap.appendChild(bar);
      row.appendChild(barWrap);
      row.appendChild(el("strong", "", fmt(a.share) + "%"));
      box.appendChild(row);
    });
  }
  function renderPopFacts() {
    var facts = [
      ["Population growth, 2025", "0.6% per year"],
      ["Fertility rate", "1.88 births per woman (2025)"],
      ["Density", "328 people per km² (UN, 2025)"],
      ["Sex ratio", "1.01 males per female (2024)"],
      ["Ageing index, 2024", "60.2% (up 11.4 points since 2019)"],
      ["Population peak (UN projection)", "about 110m in 2049"]
    ];
    var ul = $("pop-facts");
    ul.innerHTML = "";
    facts.forEach(function (f) {
      var li = el("li");
      li.appendChild(el("span", "", f[0]));
      li.appendChild(el("span", "f-val", f[1]));
      ul.appendChild(li);
    });
  }

  /* ---------- economy ---------- */
  function gdpRows() {
    var src = state.gdpMeasure === "growth" ? D.gdpGrowth : D.gdpNominal;
    if (state.gdpRange === "recent") return src.slice(5);
    if (state.gdpRange === "early") return src.slice(0, 5);
    return src;
  }
  function drawGdp() {
    var c = $("chart-gdp");
    if (!c || !$("page-economy").classList.contains("active")) return;
    var rows = gdpRows();
    if (state.gdpMeasure === "growth") {
      C.bars(c, rows, { unit: "real GDP growth, % per year", showValues: true, color: "#0e7c6b" });
      $("gdp-chart-title").textContent = "Real GDP growth by year";
      $("gdp-chart-sub").textContent = "% per year. GSO.";
    } else {
      C.line(c, rows, { unit: "nominal GDP, US$ billion", showValues: true, color: "#2f6fb2" });
      $("gdp-chart-title").textContent = "Nominal GDP by year";
      $("gdp-chart-sub").textContent = "US$ billion, current prices. GSO / World Bank WDI.";
    }
  }
  function renderGdpTable() {
    var tb = $("gdp-table").querySelector("tbody");
    tb.innerHTML = "";
    D.gdpGrowth.forEach(function (g, i) {
      var tr = document.createElement("tr");
      tr.appendChild(el("td", "", String(g.year)));
      var a = el("td", "num", fmt(g.v, 2) + "%");
      var b = el("td", "num", "$" + D.gdpNominal[i].v + "bn");
      tr.appendChild(a);
      tr.appendChild(b);
      tb.appendChild(tr);
    });
  }
  function renderSectors() {
    var c = $("chart-sectors");
    if (c && $("page-economy").classList.contains("active")) C.donut(c, D.sectors);
    var leg = $("sector-legend");
    leg.innerHTML = "";
    D.sectors.forEach(function (s, i) {
      var sp = el("span");
      var sw = el("i");
      sw.style.background = C.palette[i % C.palette.length];
      sp.appendChild(sw);
      sp.appendChild(document.createTextNode(s.name + " — " + fmt(s.share) + "%"));
      leg.appendChild(sp);
    });
  }

  /* ---------- labour ---------- */
  function renderLabour() {
    var tb = $("labour-table").querySelector("tbody");
    tb.innerHTML = "";
    D.labour.forEach(function (r) {
      var tr = document.createElement("tr");
      tr.appendChild(el("td", "", r.label));
      tr.appendChild(el("td", "num", r.value));
      tr.appendChild(el("td", "", r.year));
      tr.appendChild(el("td", "", r.source));
      tb.appendChild(tr);
    });
  }

  /* ---------- prices ---------- */
  function drawCpi() {
    var c = $("chart-cpi");
    if (!c || !$("page-prices").classList.contains("active")) return;
    var rows = state.cpiRange === "recent" ? D.cpi.slice(5) : D.cpi;
    C.line(c, rows, { unit: "average CPI inflation, % per year", showValues: true, color: "#d98a1f" });
  }
  function drawCpiGroups() {
    var c = $("chart-cpi-groups");
    if (!c || !$("page-prices").classList.contains("active")) return;
    var rows = D.cpiGroups.slice().sort(function (a, b) { return b.change - a.change; }).map(function (g) {
      return { label: g.name, v: g.change, valueText: "+" + fmt(g.change) + "%", color: "#d98a1f" };
    });
    C.hbars(c, rows, { labelWidth: 210 });
  }

  /* ---------- trade ---------- */
  function drawTrade() {
    var c = $("chart-trade");
    if (!c || !$("page-trade").classList.contains("active")) return;
    if (state.tradeView === "both") {
      C.grouped(c, D.trade.map(function (r) { return { year: r.year, a: r.exports, b: r.imports }; }), { labelA: "Exports", labelB: "Imports" });
    } else {
      var bal = D.trade.map(function (r) {
        return { year: r.year, v: Math.round((r.exports - r.imports) * 10) / 10 };
      });
      C.bars(c, bal, { unit: "trade balance, US$ billion", showValues: true, color: "#0e7c6b" });
    }
  }
  function renderPartners() {
    var tb = $("partner-table").querySelector("tbody");
    tb.innerHTML = "";
    D.partners.forEach(function (p) {
      var tr = document.createElement("tr");
      tr.appendChild(el("td", "", p.name));
      tr.appendChild(el("td", "num", "$" + fmt(p.exports) + "bn"));
      tr.appendChild(el("td", "num", "$" + fmt(p.imports) + "bn"));
      tr.appendChild(el("td", "", p.note));
      tb.appendChild(tr);
    });
  }
  function drawFdi() {
    var c = $("chart-fdi");
    if (!c || !$("page-trade").classList.contains("active")) return;
    var rows = D.fdi.map(function (f, i) {
      return { label: f.name, v: f.value, valueText: "$" + fmt(f.value) + "bn", color: C.palette[i % C.palette.length] };
    });
    C.hbars(c, rows, { labelWidth: 150 });
  }

  /* ---------- regions ---------- */
  function renderRegions() {
    var tb = $("region-table").querySelector("tbody");
    var rows = D.regions.slice();
    var key = state.regionSort;
    rows.sort(function (a, b) {
      var d = key === "name" ? a.name.localeCompare(b.name) : a[key] - b[key];
      return d * state.regionDir;
    });
    tb.innerHTML = "";
    rows.forEach(function (r) {
      var tr = document.createElement("tr");
      tr.appendChild(el("td", "", r.name));
      tr.appendChild(el("td", "num", fmt(r.pop)));
      tr.appendChild(el("td", "num", String(r.density)));
      tr.appendChild(el("td", "", r.note));
      tb.appendChild(tr);
    });
  }
  function drawCities() {
    var c = $("chart-cities");
    if (!c || !$("page-regions").classList.contains("active")) return;
    var rows = D.cities.map(function (ct, i) {
      return { label: ct.name, v: ct.pop, valueText: fmt(ct.pop) + "m", color: C.palette[i % C.palette.length] };
    });
    C.hbars(c, rows, { labelWidth: 150 });
  }

  /* ---------- overview mini charts ---------- */
  function drawOverview() {
    var g = $("chart-gdp-mini");
    if (g && $("page-overview").classList.contains("active")) {
      C.bars(g, D.gdpGrowth, { unit: "real GDP growth, %", showValues: false });
    }
    var t = $("chart-trade-mini");
    if (t && $("page-overview").classList.contains("active")) {
      C.grouped(t, D.trade.map(function (r) { return { year: r.year, a: r.exports, b: r.imports }; }), { labelA: "Exports", labelB: "Imports" });
    }
  }

  /* ---------- explorer ---------- */
  function explorerRows() {
    var q = state.exQuery.trim().toLowerCase();
    var rows = D.indicators.filter(function (r) {
      if (state.exSource && r.source !== state.exSource) return false;
      if (!q) return true;
      return (r.name + " " + r.value + " " + r.unit + " " + r.source + " " + r.year).toLowerCase().indexOf(q) !== -1;
    });
    rows.sort(function (a, b) {
      var d = state.exSort === "year" ? a.year - b.year : a.name.localeCompare(b.name);
      return d * state.exDir;
    });
    return rows;
  }
  function renderExplorer() {
    var tb = $("ex-table").querySelector("tbody");
    var rows = explorerRows();
    tb.innerHTML = "";
    rows.forEach(function (r) {
      var tr = document.createElement("tr");
      tr.appendChild(el("td", "", r.name));
      tr.appendChild(el("td", "num", r.value));
      tr.appendChild(el("td", "num", String(r.year)));
      tr.appendChild(el("td", "", r.unit));
      tr.appendChild(el("td", "", r.source));
      tb.appendChild(tr);
    });
    $("ex-count").textContent = rows.length + " of " + D.indicators.length + " indicators shown" +
      (state.exQuery ? " matching “" + state.exQuery + "”" : "") +
      (state.exSource ? " · source: " + state.exSource : "");
  }
  function fillSourceFilter() {
    var sel = $("ex-source");
    var seen = {};
    D.indicators.forEach(function (r) {
      if (!seen[r.source]) { seen[r.source] = true; sel.appendChild(el("option", "", r.source)); }
    });
  }
  function downloadCsv() {
    var rows = explorerRows();
    var lines = ["Indicator,Value,Year,Unit,Source"];
    rows.forEach(function (r) {
      lines.push([r.name, r.value, r.year, r.unit, r.source].map(function (v) {
        return "\"" + String(v).replace(/"/g, "\"\"") + "\"";
      }).join(","));
    });
    var blob = new Blob([lines.join("\n")], { type: "text/csv" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "vietnam-indicators.csv";
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  /* ---------- sources ---------- */
  function renderSources() {
    var ul = $("source-list");
    ul.innerHTML = "";
    D.sources.forEach(function (s) {
      var li = el("li");
      li.appendChild(el("span", "", s.name + " — " + s.detail));
      ul.appendChild(li);
    });
    var ol = $("note-list");
    ol.innerHTML = "";
    D.notes.forEach(function (n) {
      ol.appendChild(el("li", "", n));
    });
  }

  /* ---------- routing ---------- */
  function drawVisibleCharts() {
    drawOverview();
    drawPopulation();
    drawGdp();
    renderSectors();
    drawCpi();
    drawCpiGroups();
    drawTrade();
    drawFdi();
    drawCities();
  }
  function showRoute(route) {
    if (ROUTES.indexOf(route) === -1) route = "overview";
    state.route = route;
    ROUTES.forEach(function (r) {
      $("page-" + r).classList.toggle("active", r === route);
    });
    document.querySelectorAll("#mainnav a").forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("data-route") === route);
    });
    document.title = "VietStat Atlas — " + route.charAt(0).toUpperCase() + route.slice(1) + " · Viet Nam in Numbers";
    drawVisibleCharts();
    window.scrollTo(0, 0);
  }
  function routeFromHash() {
    var h = window.location.hash || "#/overview";
    return h.replace(/^#\/?/, "").split("/")[0] || "overview";
  }

  /* ---------- wiring ---------- */
  function pressToggle(group, attr, value) {
    document.querySelectorAll("[data-" + attr + "]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-" + attr) === value ? "true" : "false");
    });
  }
  function wire() {
    window.addEventListener("hashchange", function () { showRoute(routeFromHash()); });
    window.addEventListener("resize", function () { drawVisibleCharts(); });

    document.querySelectorAll("[data-gdp]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.gdpMeasure = b.getAttribute("data-gdp");
        pressToggle(0, "gdp", state.gdpMeasure);
        drawGdp();
      });
    });
    document.querySelectorAll("[data-range]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.gdpRange = b.getAttribute("data-range");
        pressToggle(0, "range", state.gdpRange);
        drawGdp();
      });
    });
    document.querySelectorAll("[data-pop]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.popView = b.getAttribute("data-pop");
        pressToggle(0, "pop", state.popView);
        drawPopulation();
      });
    });
    document.querySelectorAll("[data-cpi]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.cpiRange = b.getAttribute("data-cpi");
        pressToggle(0, "cpi", state.cpiRange);
        drawCpi();
      });
    });
    document.querySelectorAll("[data-trade]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.tradeView = b.getAttribute("data-trade");
        pressToggle(0, "trade", state.tradeView);
        drawTrade();
      });
    });
    document.querySelectorAll("[data-sort]").forEach(function (b) {
      b.addEventListener("click", function () {
        var k = b.getAttribute("data-sort");
        if (state.regionSort === k) state.regionDir = -state.regionDir;
        else { state.regionSort = k; state.regionDir = k === "name" ? 1 : -1; }
        renderRegions();
      });
    });
    document.querySelectorAll("[data-exsort]").forEach(function (b) {
      b.addEventListener("click", function () {
        var k = b.getAttribute("data-exsort");
        if (state.exSort === k) state.exDir = -state.exDir;
        else { state.exSort = k; state.exDir = 1; }
        renderExplorer();
      });
    });
    $("ex-q").addEventListener("input", function (e) {
      state.exQuery = e.target.value;
      renderExplorer();
    });
    $("ex-source").addEventListener("change", function (e) {
      state.exSource = e.target.value;
      renderExplorer();
    });
    $("ex-csv").addEventListener("click", downloadCsv);
    function goSearch() {
      var q = $("top-q").value.trim();
      state.exQuery = q;
      var input = $("ex-q");
      if (input) input.value = q;
      state.exSource = "";
      $("ex-source").value = "";
      renderExplorer();
      window.location.hash = "#/explorer";
      showRoute("explorer");
    }
    $("top-go").addEventListener("click", goSearch);
    $("top-q").addEventListener("keydown", function (e) {
      if (e.key === "Enter") { e.preventDefault(); goSearch(); }
    });
  }

  /* ---------- boot ---------- */
  renderHeadline();
  renderAgePyramid();
  renderPopFacts();
  renderGdpTable();
  renderSectors();
  renderLabour();
  renderPartners();
  renderRegions();
  fillSourceFilter();
  renderExplorer();
  renderSources();
  wire();
  showRoute(routeFromHash());
})();
