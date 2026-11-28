/* VietStat Atlas — small canvas chart helpers, written for this site.
   No library: every chart is drawn on a plain <canvas> so the site
   needs no network and no vendored code. */
(function () {
  "use strict";

  var INK = "#14313a";
  var MUTED = "#5d6f75";
  var GRID = "#dfe7e6";
  var TEAL = "#0e7c6b";
  var AMBER = "#d98a1f";
  var BLUE = "#2f6fb2";
  var RED = "#b3402f";
  var PALETTE = ["#0e7c6b", "#2f6fb2", "#d98a1f", "#7a5ea8", "#b3402f", "#4a9a8a"];

  function fitCanvas(canvas) {
    var ratio = window.devicePixelRatio || 1;
    var rect = canvas.getBoundingClientRect();
    var w = Math.max(120, Math.round(rect.width));
    var h = Math.max(120, Math.round(rect.height));
    if (canvas.width !== Math.round(w * ratio) || canvas.height !== Math.round(h * ratio)) {
      canvas.width = Math.round(w * ratio);
      canvas.height = Math.round(h * ratio);
    }
    var ctx = canvas.getContext("2d");
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    return { ctx: ctx, w: w, h: h };
  }

  function niceMax(v) {
    if (v <= 0) return 1;
    var p = Math.pow(10, Math.floor(Math.log10(v)));
    var n = v / p;
    var step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10;
    return step * p;
  }

  function axes(ctx, box, max, ticks) {
    ctx.strokeStyle = GRID;
    ctx.fillStyle = MUTED;
    ctx.font = "11px system-ui, sans-serif";
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.lineWidth = 1;
    for (var i = 0; i <= ticks; i++) {
      var v = (max * i) / ticks;
      var y = box.y + box.h - (box.h * i) / ticks;
      ctx.beginPath();
      ctx.moveTo(box.x, y);
      ctx.lineTo(box.x + box.w, y);
      ctx.stroke();
      ctx.fillText(String(Math.round(v * 10) / 10), box.x - 6, y);
    }
  }

  function xLabels(ctx, box, labels, step) {
    ctx.fillStyle = MUTED;
    ctx.font = "11px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    for (var i = 0; i < labels.length; i += step) {
      var x = box.x + (box.w * (i + 0.5)) / labels.length;
      ctx.fillText(labels[i], x, box.y + box.h + 6);
    }
  }

  function lineChart(canvas, points, opts) {
    var o = opts || {};
    var g = fitCanvas(canvas);
    var ctx = g.ctx;
    var padL = 44, padR = 10, padT = 26, padB = 26;
    var box = { x: padL, y: padT, w: g.w - padL - padR, h: g.h - padT - padB };
    var max = niceMax(Math.max.apply(null, points.map(function (p) { return p.v; })) * 1.08);
    var min = o.min === undefined ? 0 : o.min;
    axes(ctx, box, max, 4);
    var step = points.length > 8 ? 2 : 1;
    xLabels(ctx, box, points.map(function (p) { return String(p.year); }), step);
    ctx.strokeStyle = o.color || TEAL;
    ctx.lineWidth = 2.5;
    ctx.lineJoin = "round";
    ctx.beginPath();
    points.forEach(function (p, i) {
      var x = box.x + (box.w * i) / (points.length - 1);
      var y = box.y + box.h - ((p.v - min) / (max - min)) * box.h;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();
    ctx.fillStyle = o.color || TEAL;
    points.forEach(function (p, i) {
      var x = box.x + (box.w * i) / (points.length - 1);
      var y = box.y + box.h - ((p.v - min) / (max - min)) * box.h;
      ctx.beginPath();
      ctx.arc(x, y, 3.5, 0, Math.PI * 2);
      ctx.fill();
      if (o.showValues) {
        ctx.fillStyle = INK;
        ctx.font = "bold 11px system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "bottom";
        ctx.fillText(String(p.v), x, y - 6);
        ctx.fillStyle = o.color || TEAL;
      }
    });
    if (o.unit) {
      ctx.fillStyle = MUTED;
      ctx.font = "11px system-ui, sans-serif";
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.fillText(o.unit, padL, 0);
    }
  }

  function barChart(canvas, points, opts) {
    var o = opts || {};
    var g = fitCanvas(canvas);
    var ctx = g.ctx;
    var padL = 44, padR = 10, padT = 26, padB = 26;
    var box = { x: padL, y: padT, w: g.w - padL - padR, h: g.h - padT - padB };
    var max = niceMax(Math.max.apply(null, points.map(function (p) { return p.v; })) * 1.1);
    axes(ctx, box, max, 4);
    xLabels(ctx, box, points.map(function (p) { return String(p.year); }), points.length > 8 ? 2 : 1);
    var slot = box.w / points.length;
    points.forEach(function (p, i) {
      var bh = (p.v / max) * box.h;
      var bw = Math.min(34, slot * 0.62);
      var x = box.x + slot * i + (slot - bw) / 2;
      var y = box.y + box.h - bh;
      ctx.fillStyle = p.color || (o.color || TEAL);
      ctx.fillRect(x, y, bw, bh);
      if (o.showValues) {
        ctx.fillStyle = INK;
        ctx.font = "bold 11px system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "bottom";
        ctx.fillText(String(p.v), x + bw / 2, y - 4);
      }
    });
    if (o.unit) {
      ctx.fillStyle = MUTED;
      ctx.font = "11px system-ui, sans-serif";
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.fillText(o.unit, padL, 0);
    }
  }

  function groupedBars(canvas, rows, opts) {
    var o = opts || {};
    var g = fitCanvas(canvas);
    var ctx = g.ctx;
    var padL = 44, padR = 10, padT = 26, padB = 26;
    var box = { x: padL, y: padT, w: g.w - padL - padR, h: g.h - padT - padB };
    var max = niceMax(Math.max.apply(null, rows.map(function (r) { return Math.max(r.a, r.b); })) * 1.1);
    axes(ctx, box, max, 4);
    xLabels(ctx, box, rows.map(function (r) { return String(r.year); }), 1);
    var slot = box.w / rows.length;
    var bw = Math.min(26, slot * 0.3);
    rows.forEach(function (r, i) {
      var cx = box.x + slot * i + slot / 2;
      var ha = (r.a / max) * box.h;
      var hb = (r.b / max) * box.h;
      ctx.fillStyle = o.colorA || TEAL;
      ctx.fillRect(cx - bw - 2, box.y + box.h - ha, bw, ha);
      ctx.fillStyle = o.colorB || AMBER;
      ctx.fillRect(cx + 2, box.y + box.h - hb, bw, hb);
    });
    ctx.font = "11px system-ui, sans-serif";
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillStyle = o.colorA || TEAL;
    ctx.fillRect(padL, 0, 10, 10);
    ctx.fillStyle = INK;
    ctx.fillText(o.labelA || "A", padL + 14, 0);
    var wA = ctx.measureText(o.labelA || "A").width;
    ctx.fillStyle = o.colorB || AMBER;
    ctx.fillRect(padL + 20 + wA, 0, 10, 10);
    ctx.fillStyle = INK;
    ctx.fillText(o.labelB || "B", padL + 34 + wA, 0);
  }

  function donutChart(canvas, slices) {
    var g = fitCanvas(canvas);
    var ctx = g.ctx;
    var cx = g.w / 2, cy = g.h / 2;
    var r = Math.min(g.w, g.h) / 2 - 8;
    var total = slices.reduce(function (s, x) { return s + x.share; }, 0);
    var start = -Math.PI / 2;
    slices.forEach(function (s, i) {
      var a = (s.share / total) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, start, start + a);
      ctx.closePath();
      ctx.fillStyle = PALETTE[i % PALETTE.length];
      ctx.fill();
      start += a;
    });
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.55, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.font = "bold 15px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("100%", cx, cy - 8);
    ctx.fillStyle = MUTED;
    ctx.font = "11px system-ui, sans-serif";
    ctx.fillText("of GDP", cx, cy + 10);
  }

  function hbarChart(canvas, rows, opts) {
    var o = opts || {};
    var g = fitCanvas(canvas);
    var ctx = g.ctx;
    var max = Math.max.apply(null, rows.map(function (r) { return r.v; }));
    var rowH = g.h / rows.length;
    var labelW = o.labelWidth || 150;
    rows.forEach(function (r, i) {
      var y = i * rowH;
      var barX = labelW;
      var barW = g.w - labelW - 56;
      var bw = (r.v / max) * barW;
      ctx.fillStyle = INK;
      ctx.font = "12px system-ui, sans-serif";
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillText(r.label, labelW - 8, y + rowH / 2);
      ctx.fillStyle = r.color || PALETTE[i % PALETTE.length];
      ctx.fillRect(barX, y + rowH * 0.22, bw, rowH * 0.56);
      ctx.fillStyle = INK;
      ctx.font = "bold 12px system-ui, sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(r.valueText, barX + bw + 8, y + rowH / 2);
    });
  }

  window.VNCharts = {
    line: lineChart,
    bars: barChart,
    grouped: groupedBars,
    donut: donutChart,
    hbars: hbarChart,
    palette: PALETTE
  };
})();
