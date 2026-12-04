"use strict";
(() => {
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));

  // src/presets.ts
  var SERIES_PALETTE = {
    blue: {
      label: "\u4E3B\u84DD",
      hex: "#00AAFF",
      token100: "data/blue/100",
      token50: "data/blue/50",
      token25: "data/blue/25",
      token0: "data/blue/0"
    },
    yellow: {
      label: "\u7425\u73C0\u9EC4",
      hex: "#FDCF3A",
      token100: "data/yellow/100",
      token50: "data/yellow/50",
      token25: "data/yellow/25",
      token0: "data/yellow/0"
    },
    green: {
      label: "\u9752\u7FE0\u7EFF",
      hex: "#08FFBC",
      token100: "data/green/100",
      token50: "data/green/50",
      token25: "data/green/25",
      token0: "data/green/0"
    },
    orange: {
      label: "\u6D3B\u529B\u6A59",
      hex: "#FD7A3A",
      token100: "data/orange/100",
      token50: "data/orange/50",
      token25: "data/orange/25",
      token0: "data/orange/0"
    },
    red: {
      label: "\u544A\u8B66\u7EA2",
      hex: "#F84A4A",
      token100: "data/red/100",
      token50: "data/red/50",
      token25: "data/red/25",
      token0: "data/red/0"
    },
    violet: {
      label: "\u6781\u5149\u7D2B",
      hex: "#AC60EA",
      token100: "data/violet/100",
      token50: "data/violet/50",
      token25: "data/violet/25",
      token0: "data/violet/0"
    },
    "blue-light": {
      label: "\u6D45\u5929\u84DD",
      hex: "#91E2FF",
      token100: "data/blue-light/100",
      token50: "data/blue-light/50",
      token25: "data/blue-light/25",
      token0: "data/blue-light/0"
    }
  };
  var EXTRA_CUSTOM_HEX = [
    "#FF6B9D",
    "#38E8FF",
    "#B8FF3B",
    "#FF9F43",
    "#7C7AFF",
    "#FF5E7E",
    "#00D2D3",
    "#F368E0",
    "#FFC312",
    "#C4E538"
  ];
  function hexToRgb(hex) {
    const clean = (hex || "").replace(/^#/, "").trim();
    const full = clean.length === 3 ? clean.split("").map((ch) => ch + ch).join("") : clean.padEnd(6, "0").slice(0, 6);
    const num = parseInt(full, 16);
    if (Number.isNaN(num)) return { r: 0, g: 0.6667, b: 1 };
    return {
      r: (num >> 16 & 255) / 255,
      g: (num >> 8 & 255) / 255,
      b: (num & 255) / 255
    };
  }
  var DEFAULT_CHART_CONFIG = {
    chartType: "line",
    title: "\u672A\u6765\u4E03\u5929\u8D8B\u52BF\u76D1\u6D4B",
    width: 900,
    height: 400,
    scaleMode: "4k",
    showCardBg: false,
    bindVariables: true,
    xAxis: {
      categories: ["03-14", "03-15", "03-16", "03-17", "03-18", "03-19", "03-20"],
      showAxisLine: true,
      showScaleLine: false,
      showGrid: false,
      boundaryGap: true,
      boundaryGapSize: 48
    },
    yAxis: {
      tickCount: 4,
      showAxisLine: false,
      showGrid: true,
      gridDashed: true,
      unit: "(\u2103)",
      autoRange: true,
      min: 0,
      max: 40
    },
    zAxis: {
      enabled: false,
      unit: "(%)",
      autoRange: true,
      min: 0,
      max: 100
    },
    series: [
      { id: "s1", name: "\u6700\u9AD8\u6E29\u5EA6", values: [26, 28, 24, 27, 29, 25, 27], color: "yellow", yAxis: "left", dashed: false },
      { id: "s2", name: "\u5E73\u5747\u6E29\u5EA6", values: [20, 23, 21, 22, 24, 21, 22], color: "green", yAxis: "left", dashed: true },
      { id: "s3", name: "\u6700\u4F4E\u6E29\u5EA6", values: [15, 11, 17, 19, 12, 14, 16], color: "blue", yAxis: "left", dashed: false }
    ],
    lineStyle: {
      smooth: true,
      areaFill: false,
      areaOpacity: "25",
      dotStyle: "hollow",
      dotSize: "small",
      showDataLabels: false
    },
    barStyle: {
      orientation: "vertical",
      barFill: "gradient",
      barWidthRatio: 0.55,
      barGroupGap: 6,
      barRadius: "none",
      showDataLabels: false
    },
    legend: {
      enabled: true,
      position: "top-right",
      swatch: "line",
      lineLength: 24,
      lineThickness: 3,
      squareWidth: 16,
      squareHeight: 16,
      dotSize: 12,
      swatchRadius: 0,
      axisGap: 16
    },
    tooltip: {
      enabled: true,
      activeIndex: 4,
      showIndicatorLine: true,
      showUnit: true,
      radius: 0
    },
    pieStyle: {
      innerRadius: 0.85,
      sliceGap: 3.6,
      startAngle: -90,
      showBg: true,
      bgStyle: "base",
      showCenterText: false,
      centerValue: "",
      centerLabel: "",
      showLegend: true,
      legendType: "base",
      legendContentMode: "percent",
      legendGap: 24,
      legendItemGap: 8,
      legendUnit: "",
      legendBarWidth: 24,
      legendBarPadding: 8,
      legendDotStyle: "double"
    },
    progressStyle: {
      layout: "vertical",
      showRank: true,
      showTipCursor: true,
      cursorStyle: "rect",
      valueMode: "percent",
      barHeight: 12,
      rowGap: 16,
      valueUnit: "",
      maxMode: "100"
    },
    tableStyle: {
      showHeader: true,
      columnGap: true,
      zebraMode: "all",
      rowGap: 12,
      headerHeight: 72,
      rowHeight: 88,
      columns: [
        { id: "c1", title: "\u544A\u8B66\u7B49\u7EA7", type: "alarm", widthMode: "fixed", width: 168 },
        { id: "c2", title: "\u544A\u8B66\u5185\u5BB9", type: "single", widthMode: "fill", width: 200 },
        { id: "c3", title: "\u4F9B/\u56DE\u6E29(\u2103)", type: "dual", widthMode: "fill", width: 200 },
        { id: "c4", title: "\u65F6\u95F4", type: "date", widthMode: "fill", width: 200 }
      ],
      rows: [
        ["error", "\u4E00\u53F7\u6362\u70ED\u7AD9\u538B\u529B\u504F\u9AD8", "13.1 | 23.1", "14:42:48 2024-06-24"],
        ["warning", "\u6E29\u5EA6\u6D4B\u91CF\u503C\u504F\u9AD8", "15.4 | 21.8", "14:38:15 2024-06-24"],
        ["info", "\u6D41\u91CF\u6CE2\u52A8\u63D0\u9192", "12.8 | 22.0", "14:25:09 2024-06-24"],
        ["info", "\u4E8C\u53F7\u6CF5\u8FD0\u884C\u72B6\u6001\u6B63\u5E38", "14.2 | 24.5", "14:10:33 2024-06-24"]
      ]
    }
  };
  var VALID_CHART_TYPES = /* @__PURE__ */ new Set(["line", "bar", "stacked-bar", "pie", "progress", "table"]);
  var VALID_CELL_TYPES = /* @__PURE__ */ new Set(["alarm", "single", "dual", "date"]);
  var VALID_ZEBRA_MODES = /* @__PURE__ */ new Set(["odd", "even", "all", "none"]);
  function cloneConfig(cfg) {
    return JSON.parse(JSON.stringify(cfg));
  }
  function normalizeConfig(raw) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q, _r, _s, _t, _u, _v, _w, _x, _y, _z, _A, _B, _C, _D, _E, _F, _G, _H, _I, _J, _K, _L, _M, _N, _O, _P, _Q, _R, _S, _T, _U, _V, _W, _X, _Y, _Z, __, _$, _aa, _ba, _ca, _da, _ea, _fa, _ga, _ha, _ia, _ja, _ka, _la, _ma, _na, _oa, _pa, _qa, _ra, _sa, _ta, _ua, _va, _wa, _xa, _ya, _za, _Aa, _Ba, _Ca, _Da, _Ea, _Fa, _Ga, _Ha, _Ia, _Ja, _Ka, _La, _Ma, _Na, _Oa, _Pa, _Qa, _Ra, _Sa, _Ta, _Ua, _Va, _Wa, _Xa, _Ya, _Za, __a, _$a, _ab, _bb, _cb, _db, _eb, _fb, _gb, _hb, _ib, _jb, _kb, _lb, _mb;
    const base = cloneConfig(DEFAULT_CHART_CONFIG);
    const scaleMode = (_a = raw.scaleMode) != null ? _a : base.scaleMode;
    const is1k = scaleMode === "1k";
    const defGapSize = is1k ? 24 : 48;
    const defLegend = is1k ? { lineLength: 14, lineThickness: 2, squareWidth: 10, squareHeight: 10, dotSize: 8, swatchRadius: 0, axisGap: 8 } : { lineLength: 24, lineThickness: 3, squareWidth: 16, squareHeight: 16, dotSize: 12, swatchRadius: 0, axisGap: 16 };
    const rawType = raw.chartType;
    const isLegacyArea = rawType === "area";
    return {
      chartType: isLegacyArea ? "line" : rawType && VALID_CHART_TYPES.has(rawType) ? rawType : base.chartType,
      title: (_b = raw.title) != null ? _b : base.title,
      width: typeof raw.width === "number" ? raw.width : base.width,
      height: typeof raw.height === "number" ? raw.height : base.height,
      scaleMode,
      showCardBg: (_c = raw.showCardBg) != null ? _c : base.showCardBg,
      bindVariables: (_d = raw.bindVariables) != null ? _d : base.bindVariables,
      xAxis: {
        categories: ((_f = (_e = raw.xAxis) == null ? void 0 : _e.categories) == null ? void 0 : _f.length) ? [...raw.xAxis.categories] : [...base.xAxis.categories],
        showAxisLine: (_h = (_g = raw.xAxis) == null ? void 0 : _g.showAxisLine) != null ? _h : base.xAxis.showAxisLine,
        showScaleLine: (_j = (_i = raw.xAxis) == null ? void 0 : _i.showScaleLine) != null ? _j : base.xAxis.showScaleLine,
        showGrid: (_l = (_k = raw.xAxis) == null ? void 0 : _k.showGrid) != null ? _l : base.xAxis.showGrid,
        boundaryGap: (_n = (_m = raw.xAxis) == null ? void 0 : _m.boundaryGap) != null ? _n : true,
        boundaryGapSize: typeof ((_o = raw.xAxis) == null ? void 0 : _o.boundaryGapSize) === "number" ? raw.xAxis.boundaryGapSize : defGapSize
      },
      yAxis: {
        tickCount: (_q = (_p = raw.yAxis) == null ? void 0 : _p.tickCount) != null ? _q : base.yAxis.tickCount,
        showAxisLine: (_s = (_r = raw.yAxis) == null ? void 0 : _r.showAxisLine) != null ? _s : base.yAxis.showAxisLine,
        showGrid: (_u = (_t = raw.yAxis) == null ? void 0 : _t.showGrid) != null ? _u : base.yAxis.showGrid,
        gridDashed: (_w = (_v = raw.yAxis) == null ? void 0 : _v.gridDashed) != null ? _w : base.yAxis.gridDashed,
        unit: (_y = (_x = raw.yAxis) == null ? void 0 : _x.unit) != null ? _y : base.yAxis.unit,
        autoRange: (_A = (_z = raw.yAxis) == null ? void 0 : _z.autoRange) != null ? _A : base.yAxis.autoRange,
        min: (_C = (_B = raw.yAxis) == null ? void 0 : _B.min) != null ? _C : base.yAxis.min,
        max: (_E = (_D = raw.yAxis) == null ? void 0 : _D.max) != null ? _E : base.yAxis.max
      },
      zAxis: {
        enabled: (_G = (_F = raw.zAxis) == null ? void 0 : _F.enabled) != null ? _G : base.zAxis.enabled,
        unit: (_I = (_H = raw.zAxis) == null ? void 0 : _H.unit) != null ? _I : base.zAxis.unit,
        autoRange: (_K = (_J = raw.zAxis) == null ? void 0 : _J.autoRange) != null ? _K : base.zAxis.autoRange,
        min: (_M = (_L = raw.zAxis) == null ? void 0 : _L.min) != null ? _M : base.zAxis.min,
        max: (_O = (_N = raw.zAxis) == null ? void 0 : _N.max) != null ? _O : base.zAxis.max
      },
      series: ((_P = raw.series) == null ? void 0 : _P.length) ? raw.series.map((s, idx) => {
        const item = __spreadProps(__spreadValues({}, s), {
          values: [...s.values || []]
        });
        if (idx >= 6 && !item.customColor) {
          item.customColor = EXTRA_CUSTOM_HEX[(idx - 6) % EXTRA_CUSTOM_HEX.length];
        }
        return item;
      }) : base.series,
      lineStyle: {
        smooth: (_R = (_Q = raw.lineStyle) == null ? void 0 : _Q.smooth) != null ? _R : base.lineStyle.smooth,
        areaFill: isLegacyArea ? true : (_T = (_S = raw.lineStyle) == null ? void 0 : _S.areaFill) != null ? _T : base.lineStyle.areaFill,
        areaOpacity: (_V = (_U = raw.lineStyle) == null ? void 0 : _U.areaOpacity) != null ? _V : "25",
        dotStyle: (_X = (_W = raw.lineStyle) == null ? void 0 : _W.dotStyle) != null ? _X : base.lineStyle.dotStyle,
        dotSize: (_Z = (_Y = raw.lineStyle) == null ? void 0 : _Y.dotSize) != null ? _Z : base.lineStyle.dotSize,
        showDataLabels: (_$ = (__ = raw.lineStyle) == null ? void 0 : __.showDataLabels) != null ? _$ : base.lineStyle.showDataLabels
      },
      barStyle: {
        orientation: ((_aa = raw.barStyle) == null ? void 0 : _aa.orientation) === "horizontal" ? "horizontal" : "vertical",
        barFill: (_ca = (_ba = raw.barStyle) == null ? void 0 : _ba.barFill) != null ? _ca : base.barStyle.barFill,
        barWidthRatio: (_ea = (_da = raw.barStyle) == null ? void 0 : _da.barWidthRatio) != null ? _ea : base.barStyle.barWidthRatio,
        barGroupGap: (_ga = (_fa = raw.barStyle) == null ? void 0 : _fa.barGroupGap) != null ? _ga : base.barStyle.barGroupGap,
        barRadius: (_ia = (_ha = raw.barStyle) == null ? void 0 : _ha.barRadius) != null ? _ia : base.barStyle.barRadius,
        showDataLabels: (_ka = (_ja = raw.barStyle) == null ? void 0 : _ja.showDataLabels) != null ? _ka : base.barStyle.showDataLabels
      },
      legend: {
        enabled: (_ma = (_la = raw.legend) == null ? void 0 : _la.enabled) != null ? _ma : base.legend.enabled,
        position: (_oa = (_na = raw.legend) == null ? void 0 : _na.position) != null ? _oa : base.legend.position,
        swatch: (_qa = (_pa = raw.legend) == null ? void 0 : _pa.swatch) != null ? _qa : base.legend.swatch,
        lineLength: typeof ((_ra = raw.legend) == null ? void 0 : _ra.lineLength) === "number" ? raw.legend.lineLength : defLegend.lineLength,
        lineThickness: typeof ((_sa = raw.legend) == null ? void 0 : _sa.lineThickness) === "number" ? raw.legend.lineThickness : defLegend.lineThickness,
        squareWidth: typeof ((_ta = raw.legend) == null ? void 0 : _ta.squareWidth) === "number" ? raw.legend.squareWidth : defLegend.squareWidth,
        squareHeight: typeof ((_ua = raw.legend) == null ? void 0 : _ua.squareHeight) === "number" ? raw.legend.squareHeight : defLegend.squareHeight,
        dotSize: typeof ((_va = raw.legend) == null ? void 0 : _va.dotSize) === "number" ? raw.legend.dotSize : defLegend.dotSize,
        swatchRadius: typeof ((_wa = raw.legend) == null ? void 0 : _wa.swatchRadius) === "number" ? raw.legend.swatchRadius : defLegend.swatchRadius,
        axisGap: typeof ((_xa = raw.legend) == null ? void 0 : _xa.axisGap) === "number" ? raw.legend.axisGap : defLegend.axisGap
      },
      tooltip: {
        enabled: (_za = (_ya = raw.tooltip) == null ? void 0 : _ya.enabled) != null ? _za : base.tooltip.enabled,
        activeIndex: (_Ba = (_Aa = raw.tooltip) == null ? void 0 : _Aa.activeIndex) != null ? _Ba : base.tooltip.activeIndex,
        showIndicatorLine: (_Da = (_Ca = raw.tooltip) == null ? void 0 : _Ca.showIndicatorLine) != null ? _Da : base.tooltip.showIndicatorLine,
        showUnit: (_Fa = (_Ea = raw.tooltip) == null ? void 0 : _Ea.showUnit) != null ? _Fa : base.tooltip.showUnit,
        radius: typeof ((_Ga = raw.tooltip) == null ? void 0 : _Ga.radius) === "number" ? raw.tooltip.radius : 0
      },
      pieStyle: {
        innerRadius: typeof ((_Ha = raw.pieStyle) == null ? void 0 : _Ha.innerRadius) === "number" ? raw.pieStyle.innerRadius : base.pieStyle.innerRadius,
        sliceGap: typeof ((_Ia = raw.pieStyle) == null ? void 0 : _Ia.sliceGap) === "number" ? raw.pieStyle.sliceGap : base.pieStyle.sliceGap,
        startAngle: typeof ((_Ja = raw.pieStyle) == null ? void 0 : _Ja.startAngle) === "number" ? raw.pieStyle.startAngle : base.pieStyle.startAngle,
        showBg: (_La = (_Ka = raw.pieStyle) == null ? void 0 : _Ka.showBg) != null ? _La : base.pieStyle.showBg,
        bgStyle: ((_Ma = raw.pieStyle) == null ? void 0 : _Ma.bgStyle) === "high" ? "high" : "base",
        showCenterText: (_Oa = (_Na = raw.pieStyle) == null ? void 0 : _Na.showCenterText) != null ? _Oa : base.pieStyle.showCenterText,
        centerValue: (_Qa = (_Pa = raw.pieStyle) == null ? void 0 : _Pa.centerValue) != null ? _Qa : base.pieStyle.centerValue,
        centerLabel: (_Sa = (_Ra = raw.pieStyle) == null ? void 0 : _Ra.centerLabel) != null ? _Sa : base.pieStyle.centerLabel,
        showLegend: (_Ua = (_Ta = raw.pieStyle) == null ? void 0 : _Ta.showLegend) != null ? _Ua : base.pieStyle.showLegend,
        legendType: ((_Va = raw.pieStyle) == null ? void 0 : _Va.legendType) === "high" || ((_Wa = raw.pieStyle) == null ? void 0 : _Wa.legendType) === "bar" ? raw.pieStyle.legendType : "base",
        legendContentMode: (() => {
          var _a2, _b2;
          const m = (_a2 = raw.pieStyle) == null ? void 0 : _a2.legendContentMode;
          if (m === "value" || m === "percent" || m === "value-percent") return m;
          const legacyNum = (_b2 = raw.pieStyle) == null ? void 0 : _b2.legendContentNum;
          if (legacyNum === 3) return "value-percent";
          return base.pieStyle.legendContentMode;
        })(),
        legendGap: Math.max(0, Math.min(120, Math.round(typeof ((_Xa = raw.pieStyle) == null ? void 0 : _Xa.legendGap) === "number" && Number.isFinite(raw.pieStyle.legendGap) ? raw.pieStyle.legendGap : base.pieStyle.legendGap))),
        legendItemGap: Math.max(0, Math.min(40, Math.round(typeof ((_Ya = raw.pieStyle) == null ? void 0 : _Ya.legendItemGap) === "number" && Number.isFinite(raw.pieStyle.legendItemGap) ? raw.pieStyle.legendItemGap : base.pieStyle.legendItemGap))),
        legendUnit: typeof ((_Za = raw.pieStyle) == null ? void 0 : _Za.legendUnit) === "string" ? raw.pieStyle.legendUnit : base.pieStyle.legendUnit,
        legendBarWidth: Math.max(6, Math.min(120, Math.round(typeof ((__a = raw.pieStyle) == null ? void 0 : __a.legendBarWidth) === "number" && Number.isFinite(raw.pieStyle.legendBarWidth) ? raw.pieStyle.legendBarWidth : base.pieStyle.legendBarWidth))),
        legendBarPadding: Math.max(0, Math.min(60, Math.round(typeof ((_$a = raw.pieStyle) == null ? void 0 : _$a.legendBarPadding) === "number" && Number.isFinite(raw.pieStyle.legendBarPadding) ? raw.pieStyle.legendBarPadding : base.pieStyle.legendBarPadding))),
        legendDotStyle: ((_ab = raw.pieStyle) == null ? void 0 : _ab.legendDotStyle) === "solid" ? "solid" : "double"
      },
      progressStyle: {
        layout: ((_bb = raw.progressStyle) == null ? void 0 : _bb.layout) === "horizontal" ? "horizontal" : "vertical",
        showRank: (_db = (_cb = raw.progressStyle) == null ? void 0 : _cb.showRank) != null ? _db : base.progressStyle.showRank,
        showTipCursor: (_fb = (_eb = raw.progressStyle) == null ? void 0 : _eb.showTipCursor) != null ? _fb : base.progressStyle.showTipCursor,
        cursorStyle: ((_gb = raw.progressStyle) == null ? void 0 : _gb.cursorStyle) === "circle" ? "circle" : "rect",
        valueMode: ((_hb = raw.progressStyle) == null ? void 0 : _hb.valueMode) === "raw" ? "raw" : "percent",
        barHeight: typeof ((_ib = raw.progressStyle) == null ? void 0 : _ib.barHeight) === "number" ? raw.progressStyle.barHeight : is1k ? 6 : 12,
        rowGap: typeof ((_jb = raw.progressStyle) == null ? void 0 : _jb.rowGap) === "number" ? raw.progressStyle.rowGap : is1k ? 8 : 16,
        valueUnit: (_lb = (_kb = raw.progressStyle) == null ? void 0 : _kb.valueUnit) != null ? _lb : base.progressStyle.valueUnit,
        maxMode: ((_mb = raw.progressStyle) == null ? void 0 : _mb.maxMode) === "auto" ? "auto" : "100"
      },
      tableStyle: (() => {
        var _a2, _b2;
        const rawTs = raw.tableStyle;
        const rawCols = Array.isArray(rawTs == null ? void 0 : rawTs.columns) && rawTs.columns.length > 0 ? rawTs.columns : base.tableStyle.columns;
        const cols = rawCols.map((c, idx) => {
          const w = typeof (c == null ? void 0 : c.width) === "number" && Number.isFinite(c.width) ? c.width : 168;
          const clampedW = Math.max(60, Math.min(1200, Math.round(w)));
          return {
            id: typeof (c == null ? void 0 : c.id) === "string" && c.id ? c.id : `c${idx + 1}`,
            title: typeof (c == null ? void 0 : c.title) === "string" ? c.title : `\u5217 ${idx + 1}`,
            type: (c == null ? void 0 : c.type) && VALID_CELL_TYPES.has(c.type) ? c.type : "single",
            widthMode: (c == null ? void 0 : c.widthMode) === "fixed" || (c == null ? void 0 : c.widthMode) === "fill" || (c == null ? void 0 : c.widthMode) === "hug" ? c.widthMode : idx === 0 ? "fixed" : "fill",
            width: clampedW
          };
        });
        const rawRows = Array.isArray(rawTs == null ? void 0 : rawTs.rows) && rawTs.rows.length > 0 ? rawTs.rows : base.tableStyle.rows;
        const colCount = cols.length;
        const rows = rawRows.map((r) => {
          const arr = Array.isArray(r) ? r : [];
          return Array.from({ length: colCount }, (_, ci) => {
            const v = arr[ci];
            return v !== void 0 && v !== null ? String(v) : "";
          });
        });
        const rawRowGap = typeof (rawTs == null ? void 0 : rawTs.rowGap) === "number" && Number.isFinite(rawTs.rowGap) ? rawTs.rowGap : base.tableStyle.rowGap;
        const rawHeaderH = typeof (rawTs == null ? void 0 : rawTs.headerHeight) === "number" && Number.isFinite(rawTs.headerHeight) ? rawTs.headerHeight : base.tableStyle.headerHeight;
        const rawRowH = typeof (rawTs == null ? void 0 : rawTs.rowHeight) === "number" && Number.isFinite(rawTs.rowHeight) ? rawTs.rowHeight : base.tableStyle.rowHeight;
        return {
          showHeader: (_a2 = rawTs == null ? void 0 : rawTs.showHeader) != null ? _a2 : base.tableStyle.showHeader,
          columnGap: (_b2 = rawTs == null ? void 0 : rawTs.columnGap) != null ? _b2 : base.tableStyle.columnGap,
          zebraMode: (rawTs == null ? void 0 : rawTs.zebraMode) && VALID_ZEBRA_MODES.has(rawTs.zebraMode) ? rawTs.zebraMode : base.tableStyle.zebraMode,
          rowGap: Math.max(0, Math.min(40, Math.round(rawRowGap))),
          headerHeight: Math.max(24, Math.min(240, Math.round(rawHeaderH))),
          rowHeight: Math.max(24, Math.min(240, Math.round(rawRowH))),
          columns: cols,
          rows
        };
      })()
    };
  }

  // src/geometry.ts
  function niceNum(range, round) {
    if (range <= 0 || !Number.isFinite(range)) return 1;
    const exponent = Math.floor(Math.log10(range));
    const fraction = range / Math.pow(10, exponent);
    let niceFraction;
    if (round) {
      if (fraction < 1.5) niceFraction = 1;
      else if (fraction < 3) niceFraction = 2;
      else if (fraction < 7) niceFraction = 5;
      else niceFraction = 10;
    } else {
      if (fraction <= 1) niceFraction = 1;
      else if (fraction <= 2) niceFraction = 2;
      else if (fraction <= 2.5) niceFraction = 2.5;
      else if (fraction <= 5) niceFraction = 5;
      else niceFraction = 10;
    }
    return niceFraction * Math.pow(10, exponent);
  }
  function computeNiceScale(rawMin, rawMax, intervals, autoRange) {
    const safeIntervals = Math.max(1, Math.min(19, Math.round(intervals)));
    if (!autoRange) {
      const min = Number.isFinite(rawMin) ? rawMin : 0;
      const max = Number.isFinite(rawMax) && rawMax > min ? rawMax : min + 100;
      const step2 = (max - min) / safeIntervals;
      const ticks2 = [];
      for (let i = 0; i <= safeIntervals; i++) {
        ticks2.push(Number((min + step2 * i).toFixed(4)));
      }
      return { min, max, step: step2, ticks: ticks2 };
    }
    const dataMin = rawMin >= 0 ? 0 : rawMin;
    let dataMax = rawMax;
    if (!Number.isFinite(dataMax) || dataMax <= dataMin) {
      dataMax = dataMin + 10;
    }
    const rawRange = dataMax - dataMin;
    let step = niceNum(rawRange / safeIntervals, false);
    let niceMin = dataMin < 0 ? Math.floor(dataMin / step) * step : 0;
    if (niceMin + step * safeIntervals < dataMax) {
      step = niceNum((dataMax - niceMin) / safeIntervals, false);
      niceMin = dataMin < 0 ? Math.floor(dataMin / step) * step : 0;
    }
    const ticks = [];
    for (let i = 0; i <= safeIntervals; i++) {
      ticks.push(Number((niceMin + step * i).toFixed(4)));
    }
    return {
      min: niceMin,
      max: ticks[ticks.length - 1],
      step,
      ticks
    };
  }
  function formatTickNumber(n) {
    if (!Number.isFinite(n)) return "0";
    const rounded = Math.round(n * 1e3) / 1e3;
    if (Math.abs(rounded) >= 1e4) {
      return `${+(rounded / 1e4).toFixed(1)}w`;
    }
    return String(rounded);
  }
  function isHorizontalBarMode(cfg) {
    return (cfg.chartType === "bar" || cfg.chartType === "stacked-bar") && cfg.barStyle.orientation === "horizontal";
  }
  function getDataExtent(cfg, axis) {
    var _a, _b;
    const catCount = Math.max(1, cfg.xAxis.categories.length);
    const targetSeries = isHorizontalBarMode(cfg) && axis === "left" ? cfg.series : cfg.series.filter((s) => s.yAxis === axis);
    if (targetSeries.length === 0) {
      return { min: 0, max: 100 };
    }
    if (cfg.chartType === "stacked-bar" && axis === "left") {
      let minSum = 0;
      let maxSum = 0;
      for (let i = 0; i < catCount; i++) {
        let pos = 0;
        let neg = 0;
        for (const s of targetSeries) {
          const v = (_a = s.values[i]) != null ? _a : 0;
          if (v >= 0) pos += v;
          else neg += v;
        }
        if (pos > maxSum) maxSum = pos;
        if (neg < minSum) minSum = neg;
      }
      return { min: minSum, max: maxSum === minSum ? minSum + 10 : maxSum };
    }
    let minV = Infinity;
    let maxV = -Infinity;
    for (const s of targetSeries) {
      for (let i = 0; i < catCount; i++) {
        const v = (_b = s.values[i]) != null ? _b : 0;
        if (v < minV) minV = v;
        if (v > maxV) maxV = v;
      }
    }
    if (!Number.isFinite(minV)) minV = 0;
    if (!Number.isFinite(maxV)) maxV = 100;
    return { min: minV, max: maxV };
  }
  function computePlotArea(cfg, leftScale, rightScale, effScale) {
    var _a;
    const fontSize = effScale === "1k" ? 12 : 24;
    const charWidth = fontSize * 0.62;
    const horizontalBar = isHorizontalBarMode(cfg);
    const estimateLabelW = (str) => {
      let units = 0;
      for (const ch of str) {
        units += ch.charCodeAt(0) > 255 ? 1 : 0.62;
      }
      return Math.ceil(units * fontSize);
    };
    const scaleTickReserve = horizontalBar && cfg.xAxis.showScaleLine ? effScale === "1k" ? 4 : 6 : 0;
    const leftLabelW = horizontalBar ? Math.max(
      fontSize,
      ...(cfg.xAxis.categories.length ? cfg.xAxis.categories : ["A"]).map(estimateLabelW)
    ) + scaleTickReserve : Math.ceil(
      Math.max(1, ...leftScale.ticks.map((t) => formatTickNumber(t).length)) * charWidth
    );
    const padOuter = cfg.showCardBg ? effScale === "1k" ? 16 : 32 : effScale === "1k" ? 6 : 12;
    const yLabelGap = effScale === "1k" ? 6 : 12;
    let rightLabelW = 0;
    if (horizontalBar) {
      const lastTick = (_a = leftScale.ticks[leftScale.ticks.length - 1]) != null ? _a : 0;
      rightLabelW = Math.ceil(formatTickNumber(lastTick).length * charWidth * 0.5) + (effScale === "1k" ? 2 : 4);
    } else if (rightScale && cfg.zAxis.enabled) {
      const maxRightTickLen = Math.max(
        1,
        ...rightScale.ticks.map((t) => formatTickNumber(t).length)
      );
      rightLabelW = Math.ceil(maxRightTickLen * charWidth) + yLabelGap;
    }
    const axisGap = Number.isFinite(cfg.legend.axisGap) ? Math.max(0, cfg.legend.axisGap) : effScale === "1k" ? 8 : 16;
    const hasTopLegend = cfg.legend.enabled && cfg.legend.position !== "bottom-center";
    const hasUnitOrTopLegend = Boolean(cfg.yAxis.unit) || !horizontalBar && Boolean(cfg.zAxis.enabled && cfg.zAxis.unit) || hasTopLegend;
    const topRowH = Math.ceil(fontSize * 1.15);
    const halfTickH = Math.ceil(topRowH / 2);
    const topGap = hasTopLegend ? axisGap : effScale === "1k" ? 8 : 16;
    const bottomLegendH = cfg.legend.enabled && cfg.legend.position === "bottom-center" ? topRowH + axisGap : 0;
    const xLabelH = Math.ceil(fontSize * 1.3) + (!horizontalBar && cfg.xAxis.showScaleLine ? effScale === "1k" ? 6 : 12 : effScale === "1k" ? 6 : 10);
    const left = padOuter + leftLabelW + yLabelGap;
    const right = Math.max(left + 80, cfg.width - padOuter - rightLabelW);
    const top = padOuter + (hasUnitOrTopLegend ? topRowH + topGap + halfTickH : halfTickH);
    const bottom = Math.max(top + 60, cfg.height - padOuter - xLabelH - bottomLegendH);
    return {
      left,
      top,
      right,
      bottom,
      width: right - left,
      height: bottom - top
    };
  }
  function resolveBoundaryPad(cfg, plot, count) {
    if (cfg.xAxis.boundaryGap) {
      const raw = Number(cfg.xAxis.boundaryGapSize);
      const size = Number.isFinite(raw) ? raw : 0;
      return Math.max(0, Math.min(size, plot.width * 0.42));
    }
    const isBarLike = cfg.chartType === "bar" || cfg.chartType === "stacked-bar";
    if (!isBarLike) return 0;
    const safeCount = Math.max(1, count);
    const ratio = Math.max(0.2, Math.min(0.88, cfg.barStyle.barWidthRatio));
    return Math.min(
      plot.width / (safeCount * 2),
      plot.width / safeCount * ratio * 0.5
    );
  }
  function getCategoryX(index, count, plot, boundaryGap, boundaryGapSize = 0) {
    if (count <= 0) return plot.left;
    if (count === 1) return plot.left + plot.width / 2;
    if (boundaryGap) {
      const padX = Math.max(0, Math.min(boundaryGapSize, plot.width * 0.42));
      const innerW = Math.max(1, plot.width - padX * 2);
      return plot.left + padX + innerW / (count - 1) * index;
    }
    const step = plot.width / (count - 1);
    return plot.left + step * index;
  }
  function getBarSlotWidth(count, plot, padX) {
    if (count <= 1) {
      return Math.max(16, plot.width - padX * 2);
    }
    const innerW = Math.max(1, plot.width - padX * 2);
    const pitch = innerW / (count - 1);
    if (padX > 0) {
      return Math.min(pitch, padX * 2);
    }
    return pitch;
  }
  function valueToY(val, scale, plot) {
    const span = scale.max - scale.min || 1;
    const ratio = (val - scale.min) / span;
    return plot.bottom - ratio * plot.height;
  }
  function resolveBoundaryPadY(cfg, plot, count) {
    if (cfg.xAxis.boundaryGap) {
      const raw = Number(cfg.xAxis.boundaryGapSize);
      const size = Number.isFinite(raw) ? raw : 0;
      return Math.max(0, Math.min(size, plot.height * 0.42));
    }
    const safeCount = Math.max(1, count);
    const ratio = Math.max(0.2, Math.min(0.88, cfg.barStyle.barWidthRatio));
    return Math.min(
      plot.height / (safeCount * 2),
      plot.height / safeCount * ratio * 0.5
    );
  }
  function getCategoryY(index, count, plot, boundaryGap, boundaryGapSize = 0) {
    if (count <= 0) return plot.top;
    if (count === 1) return plot.top + plot.height / 2;
    if (boundaryGap) {
      const padY = Math.max(0, Math.min(boundaryGapSize, plot.height * 0.42));
      const innerH = Math.max(1, plot.height - padY * 2);
      return plot.top + padY + innerH / (count - 1) * index;
    }
    const step = plot.height / (count - 1);
    return plot.top + step * index;
  }
  function getBarSlotHeight(count, plot, padY) {
    if (count <= 1) {
      return Math.max(16, plot.height - padY * 2);
    }
    const innerH = Math.max(1, plot.height - padY * 2);
    const pitch = innerH / (count - 1);
    if (padY > 0) {
      return Math.min(pitch, padY * 2);
    }
    return pitch;
  }
  function valueToX(val, scale, plot) {
    const span = scale.max - scale.min || 1;
    const ratio = (val - scale.min) / span;
    return plot.left + ratio * plot.width;
  }
  function catmullRomToCubicSegments(points, minY, maxY, tension = 0.22) {
    if (points.length < 2) return [];
    const clampY = (y) => Math.max(minY, Math.min(maxY, y));
    const segs = [];
    for (let i = 0; i < points.length - 1; i++) {
      const p0 = points[Math.max(0, i - 1)];
      const p1 = points[i];
      const p2 = points[i + 1];
      const p3 = points[Math.min(points.length - 1, i + 2)];
      const cp1x = p1.x + (p2.x - p0.x) * tension;
      const cp1y = clampY(p1.y + (p2.y - p0.y) * tension);
      const cp2x = p2.x - (p3.x - p1.x) * tension;
      const cp2y = clampY(p2.y - (p3.y - p1.y) * tension);
      segs.push({
        cp1: { x: cp1x, y: cp1y },
        cp2: { x: cp2x, y: cp2y },
        end: p2
      });
    }
    return segs;
  }
  function buildVectorPathData(points, smooth, minY, maxY) {
    if (points.length === 0) return "";
    const fmt = (n) => (Math.round(n * 100) / 100).toString();
    let d = `M ${fmt(points[0].x)} ${fmt(points[0].y)}`;
    if (!smooth || points.length < 3) {
      for (let i = 1; i < points.length; i++) {
        d += ` L ${fmt(points[i].x)} ${fmt(points[i].y)}`;
      }
      return d;
    }
    const segs = catmullRomToCubicSegments(points, minY, maxY);
    for (const s of segs) {
      d += ` C ${fmt(s.cp1.x)} ${fmt(s.cp1.y)} ${fmt(s.cp2.x)} ${fmt(s.cp2.y)} ${fmt(s.end.x)} ${fmt(s.end.y)}`;
    }
    return d;
  }
  function buildAreaPathData(points, baselineY, smooth, minY, maxY) {
    if (points.length < 2) return "";
    const fmt = (n) => (Math.round(n * 100) / 100).toString();
    const topPath = buildVectorPathData(points, smooth, minY, maxY);
    const last = points[points.length - 1];
    const first = points[0];
    return `${topPath} L ${fmt(last.x)} ${fmt(baselineY)} L ${fmt(first.x)} ${fmt(baselineY)} Z`;
  }
  function computePieSlices(values, startAngleDeg, sliceGapDeg) {
    const safeStartDeg = Number.isFinite(startAngleDeg) ? startAngleDeg : -90;
    const startRad = safeStartDeg * Math.PI / 180;
    const entries = values.map((raw, idx) => ({ idx, val: Number.isFinite(raw) && raw > 0 ? raw : 0 })).filter((item) => item.val > 0);
    if (entries.length === 0) {
      if (values.length === 0) return [];
      const equalCount = values.length;
      const gapRad2 = equalCount <= 1 ? 0 : Math.min(Math.max(0, sliceGapDeg) * Math.PI / 180, Math.PI / equalCount);
      const sweep = (Math.PI * 2 - gapRad2 * equalCount) / equalCount;
      let cursor2 = startRad + (equalCount > 1 ? gapRad2 / 2 : 0);
      return values.map((_, idx) => {
        const s = cursor2;
        const e = s + sweep;
        cursor2 = e + gapRad2;
        return {
          seriesIndex: idx,
          value: 0,
          percent: 100 / equalCount,
          startingAngle: s,
          endingAngle: e
        };
      });
    }
    const m = entries.length;
    const total = entries.reduce((acc, it) => acc + it.val, 0);
    const gapRad = m <= 1 ? 0 : Math.min(Math.max(0, sliceGapDeg) * Math.PI / 180, Math.PI / m);
    const usable = Math.PI * 2 - gapRad * m;
    let cursor = startRad + (m > 1 ? gapRad / 2 : 0);
    return entries.map((it) => {
      const ratio = it.val / total;
      const sweep = usable * ratio;
      const s = cursor;
      const e = s + sweep;
      cursor = e + gapRad;
      return {
        seriesIndex: it.idx,
        value: it.val,
        percent: ratio * 100,
        startingAngle: s,
        endingAngle: e
      };
    });
  }

  // src/renderer.ts
  var PLUGIN_DATA_KEY = "bigscreen_chart_config";
  function isCustomSeries(s, idx) {
    return Boolean(s.customColor) || idx >= 6;
  }
  function getCustomSeriesHex(s, idx) {
    if (s.customColor) return s.customColor;
    return EXTRA_CUSTOM_HEX[Math.max(0, idx - 6) % EXTRA_CUSTOM_HEX.length];
  }
  function makeRawSolidPaint(hex, opacity = 1) {
    const rgb = hexToRgb(hex);
    return {
      type: "SOLID",
      color: rgb,
      opacity
    };
  }
  function makeRawVerticalGradientPaint(hex, topAlpha, bottomAlpha) {
    const rgb = hexToRgb(hex);
    return {
      type: "GRADIENT_LINEAR",
      gradientTransform: [
        [0, 1, 0],
        [-1, 0, 1]
      ],
      gradientStops: [
        { position: 0, color: __spreadProps(__spreadValues({}, rgb), { a: topAlpha }) },
        { position: 1, color: __spreadProps(__spreadValues({}, rgb), { a: bottomAlpha }) }
      ]
    };
  }
  function makeRawHorizontalGradientPaint(hex, rightAlpha, leftAlpha) {
    const rgb = hexToRgb(hex);
    return {
      type: "GRADIENT_LINEAR",
      gradientTransform: [
        [-1, 0, 1],
        [0, -1, 1]
      ],
      gradientStops: [
        { position: 0, color: __spreadProps(__spreadValues({}, rgb), { a: rightAlpha }) },
        { position: 1, color: __spreadProps(__spreadValues({}, rgb), { a: leftAlpha }) }
      ]
    };
  }
  async function makeSeriesSolidPaint(s, idx, tokens) {
    var _a;
    if (isCustomSeries(s, idx)) {
      return makeRawSolidPaint(getCustomSeriesHex(s, idx), 1);
    }
    const pal = (_a = SERIES_PALETTE[s.color]) != null ? _a : SERIES_PALETTE.blue;
    return tokens.makeSolidPaint(pal.token100);
  }
  async function makeSeriesTint25Paint(s, idx, tokens) {
    var _a;
    if (isCustomSeries(s, idx)) {
      return makeRawSolidPaint(getCustomSeriesHex(s, idx), 0.25);
    }
    const pal = (_a = SERIES_PALETTE[s.color]) != null ? _a : SERIES_PALETTE.blue;
    return tokens.makeSolidPaint(pal.token25);
  }
  async function makeSeriesAreaPaint(s, idx, topOpacity, tokens) {
    var _a;
    if (isCustomSeries(s, idx)) {
      const aTop = topOpacity === "50" ? 0.5 : 0.25;
      return makeRawVerticalGradientPaint(getCustomSeriesHex(s, idx), aTop, 0);
    }
    const pal = (_a = SERIES_PALETTE[s.color]) != null ? _a : SERIES_PALETTE.blue;
    const topTok = topOpacity === "50" ? pal.token50 : pal.token25;
    return tokens.makeVerticalGradientPaint(topTok, pal.token0);
  }
  async function makeSeriesBarPaint(s, idx, barFill, tokens, orientation = "vertical") {
    var _a;
    if (isCustomSeries(s, idx)) {
      const hex = getCustomSeriesHex(s, idx);
      if (barFill !== "gradient") return makeRawSolidPaint(hex, 1);
      return orientation === "horizontal" ? makeRawHorizontalGradientPaint(hex, 1, 0.25) : makeRawVerticalGradientPaint(hex, 1, 0.25);
    }
    const pal = (_a = SERIES_PALETTE[s.color]) != null ? _a : SERIES_PALETTE.blue;
    if (barFill !== "gradient") return tokens.makeSolidPaint(pal.token100);
    return orientation === "horizontal" ? tokens.makeHorizontalGradientPaint(pal.token100, pal.token25) : tokens.makeVerticalGradientPaint(pal.token100, pal.token25);
  }
  async function loadBestFonts() {
    const avail = await figma.listAvailableFontsAsync();
    const has = (family, style) => avail.some((f) => f.fontName.family === family && f.fontName.style === style);
    const pick = (familyPref, stylePref) => {
      var _a, _b;
      for (const fam of familyPref) {
        for (const st of stylePref) {
          if (has(fam, st)) return { family: fam, style: st };
        }
      }
      return (_b = (_a = avail[0]) == null ? void 0 : _a.fontName) != null ? _b : { family: "Inter", style: "Regular" };
    };
    const regular = pick(["OPPO Sans 4.0", "OPlusSans 3.0", "Inter"], ["Regular"]);
    const medium = pick(["OPPO Sans 4.0", "OPlusSans 3.0", "Inter"], ["Medium", "Regular"]);
    const bold = pick(["OPPO Sans 4.0", "Inter"], ["Bold", "Semi Bold", "Medium", "Regular"]);
    const uniq = [];
    const seen = /* @__PURE__ */ new Set();
    for (const fn of [regular, medium, bold]) {
      const k = `${fn.family}::${fn.style}`;
      if (!seen.has(k)) {
        seen.add(k);
        uniq.push(fn);
        await figma.loadFontAsync(fn);
      }
    }
    return { regular, medium, bold };
  }
  function collectNeededTokens(cfg) {
    const names = [
      "font/family/base",
      "font/size/xs",
      "font/size/sm",
      "font/size/base",
      "font/size/lg",
      "font/weight/normal",
      "font/weight/medium",
      "font/weight/bold",
      "chart/axis/primary/color",
      "chart/axis/secondary/color",
      "chart/axis/text/color",
      "chart/axis/border/width",
      "chart/grid/border/width",
      "chart/line/width",
      "chart/pie/border/width",
      "chart/pie/outer/border/width",
      "chart/legend/border/width",
      "chart/progress/border/width",
      "tooltip/background",
      "chart/tooltip/radius",
      "surface/decoration/background",
      "surface/divider/color",
      "surface/fill/35",
      "surface/fill/50",
      "surface/fill/75",
      "surface/fill/100",
      "data/blue/100",
      "data/blue-deep/50",
      "data/blue-deep/25",
      "data/yellow/25",
      "data/yellow/100",
      "data/green/25",
      "data/green/100",
      "data/white",
      "content/background",
      "content/border/color",
      "text/color",
      "text/secondary/color",
      "border/width/thin",
      "border/width/base",
      "spacing/gap/xxxxs",
      "spacing/gap/xxxs",
      "spacing/gap/xxs",
      "spacing/gap/xs",
      "spacing/gap/sm",
      "spacing/gap/base",
      "spacing/gap/ms",
      "spacing/padding/xxxxs",
      "spacing/padding/xxxs",
      "spacing/padding/xxs",
      "spacing/padding/xs",
      "spacing/padding/sm",
      "spacing/padding/base",
      "spacing/padding/ms",
      "radius/none",
      "radius/sm",
      "radius/md",
      "radius/lg"
    ];
    cfg.series.forEach((s, idx) => {
      var _a;
      if (!isCustomSeries(s, idx)) {
        const p = (_a = SERIES_PALETTE[s.color]) != null ? _a : SERIES_PALETTE.blue;
        names.push(p.token100, p.token50, p.token25, p.token0);
      }
    });
    if (cfg.chartType === "table") {
      names.push(
        "status/info/background",
        "status/info/border/color",
        "status/info/color",
        "status/warning/background",
        "status/warning/border/color",
        "status/warning/color",
        "status/error/background",
        "status/error/border/color",
        "status/error/color"
      );
    }
    return names;
  }
  async function createAxisLabel(parent, text, font, fontSize, colorPaint, tokens, sizeToken, weightToken) {
    const t = figma.createText();
    t.fontName = font;
    t.characters = text;
    t.fontSize = fontSize;
    t.lineHeight = { unit: "PERCENT", value: 115 };
    t.fills = [colorPaint];
    await tokens.bindTextStyleProps(t, sizeToken, weightToken);
    parent.appendChild(t);
    return t;
  }
  async function createLineVector(parent, name, x1, y1, x2, y2, paint, weightVal, weightToken, dashPattern, tokens) {
    const v = figma.createVector();
    v.name = name;
    const f = (n) => (Math.round(n * 100) / 100).toString();
    v.vectorPaths = [
      {
        windingRule: "NONE",
        data: `M ${f(x1)} ${f(y1)} L ${f(x2)} ${f(y2)}`
      }
    ];
    v.fills = [];
    v.strokes = [paint];
    v.strokeWeight = weightVal;
    v.strokeCap = "NONE";
    if (dashPattern.length > 0) {
      v.dashPattern = dashPattern;
    }
    parent.appendChild(v);
    await tokens.bindField(v, "strokeWeight", weightToken);
    return v;
  }
  async function renderChart(rawCfg, tokens, existingRoot) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _i;
    const cfg = normalizeConfig(rawCfg);
    await tokens.init(cfg.scaleMode, cfg.bindVariables);
    await tokens.prewarm(collectNeededTokens(cfg));
    const fonts = await loadBestFonts();
    let root;
    if (existingRoot && !existingRoot.removed) {
      root = existingRoot;
      root.resizeWithoutConstraints(cfg.width, cfg.height);
      for (const ch of [...root.children]) {
        ch.remove();
      }
    } else {
      root = figma.createFrame();
      root.resizeWithoutConstraints(cfg.width, cfg.height);
      const center = figma.viewport.center;
      root.x = Math.round(center.x - cfg.width / 2);
      root.y = Math.round(center.y - cfg.height / 2);
      figma.currentPage.appendChild(root);
    }
    root.name = ((_a = cfg.title) == null ? void 0 : _a.trim()) || "\u5927\u5C4F\u56FE\u8868";
    root.layoutMode = "NONE";
    root.clipsContent = cfg.showCardBg;
    if (cfg.showCardBg) {
      root.fills = [await tokens.makeSolidPaint("content/background")];
      root.strokes = [await tokens.makeSolidPaint("content/border/color")];
      root.strokeWeight = 1;
      root.cornerRadius = 8;
      await tokens.bindField(root, "strokeWeight", "border/width/thin");
      await tokens.bindField(root, "cornerRadius", "radius/lg");
    } else {
      root.fills = [];
      root.strokes = [];
    }
    tokens.applyScaleMode(root, cfg.scaleMode);
    const effScale = tokens.getEffectiveScale(root);
    if (cfg.chartType === "pie") {
      await renderPieChart(root, cfg, tokens, fonts, effScale);
      root.setPluginData(PLUGIN_DATA_KEY, JSON.stringify(cfg));
      root.setRelaunchData({ edit: "\u7F16\u8F91 / \u91CD\u7ED8\u56FE\u8868" });
      return root;
    }
    if (cfg.chartType === "progress") {
      await renderProgressChart(root, cfg, tokens, fonts, effScale);
      root.setPluginData(PLUGIN_DATA_KEY, JSON.stringify(cfg));
      root.setRelaunchData({ edit: "\u7F16\u8F91 / \u91CD\u7ED8\u56FE\u8868" });
      return root;
    }
    if (cfg.chartType === "table") {
      await renderTableChart(root, cfg, tokens, fonts, effScale);
      root.setPluginData(PLUGIN_DATA_KEY, JSON.stringify(cfg));
      root.setRelaunchData({ edit: "\u7F16\u8F91 / \u91CD\u7ED8\u56FE\u8868" });
      return root;
    }
    const labelFontSize = tokens.getFallbackFloat("font/size/xs", effScale) || (effScale === "1k" ? 12 : 24);
    const axisWeightVal = tokens.getFallbackFloat("chart/axis/border/width", effScale) || (effScale === "1k" ? 2 : 3);
    const gridWeightVal = tokens.getFallbackFloat("chart/grid/border/width", effScale) || (effScale === "1k" ? 1 : 2);
    const lineWeightVal = tokens.getFallbackFloat("chart/line/width", effScale) || (effScale === "1k" ? 2 : 3);
    const leftExtent = getDataExtent(cfg, "left");
    const leftScale = computeNiceScale(
      cfg.yAxis.autoRange ? leftExtent.min : cfg.yAxis.min,
      cfg.yAxis.autoRange ? leftExtent.max : cfg.yAxis.max,
      cfg.yAxis.tickCount,
      cfg.yAxis.autoRange
    );
    const isHorizontalBar = isHorizontalBarMode(cfg);
    let rightScale = null;
    if (!isHorizontalBar && cfg.zAxis.enabled && cfg.chartType !== "stacked-bar") {
      const rightExtent = getDataExtent(cfg, "right");
      const hasRightSeries = cfg.series.some((s) => s.yAxis === "right");
      rightScale = computeNiceScale(
        cfg.zAxis.autoRange ? hasRightSeries ? rightExtent.min : 0 : cfg.zAxis.min,
        cfg.zAxis.autoRange ? hasRightSeries ? rightExtent.max : 100 : cfg.zAxis.max,
        leftScale.ticks.length - 1,
        cfg.zAxis.autoRange
      );
    }
    const plot = computePlotArea(cfg, leftScale, rightScale, effScale);
    const categories = cfg.xAxis.categories.length > 0 ? cfg.xAxis.categories : ["A", "B", "C", "D"];
    const catCount = categories.length;
    const isBarLike = cfg.chartType === "bar" || cfg.chartType === "stacked-bar";
    const padX = resolveBoundaryPad(cfg, plot, catCount);
    const padY = resolveBoundaryPadY(cfg, plot, catCount);
    const axisPrimaryPaint = await tokens.makeSolidPaint("chart/axis/primary/color");
    const axisSecondaryPaint = await tokens.makeSolidPaint("chart/axis/secondary/color");
    const axisTextPaint = await tokens.makeSolidPaint("chart/axis/text/color");
    const textPrimaryPaint = await tokens.makeSolidPaint("text/color");
    const dashArr = effScale === "1k" ? [4, 4] : [6, 6];
    const gridGroupNodes = [];
    const labelGroupNodes = [];
    const tickCount = leftScale.ticks.length;
    const yLabelGap = effScale === "1k" ? 6 : 12;
    const padOuter = cfg.showCardBg ? effScale === "1k" ? 16 : 32 : effScale === "1k" ? 6 : 12;
    let minYLabelX = Infinity;
    let minYLabelTop = Infinity;
    const scaleTickLen = effScale === "1k" ? 4 : 6;
    const xLabelTop = plot.bottom + (!isHorizontalBar && cfg.xAxis.showScaleLine ? scaleTickLen + (effScale === "1k" ? 4 : 6) : effScale === "1k" ? 6 : 10);
    let maxXLabelBottom = xLabelTop + Math.ceil(labelFontSize * 1.15);
    if (isHorizontalBar) {
      for (let i = 0; i < tickCount; i++) {
        const val = leftScale.ticks[i];
        const vx = valueToX(val, leftScale, plot);
        if (cfg.yAxis.showGrid && !(i === 0 && cfg.xAxis.showAxisLine)) {
          gridGroupNodes.push(
            await createLineVector(
              root,
              `Grid X-${i}`,
              vx,
              plot.top,
              vx,
              plot.bottom,
              axisSecondaryPaint,
              gridWeightVal,
              "chart/grid/border/width",
              cfg.yAxis.gridDashed ? dashArr : [],
              tokens
            )
          );
        }
        const vLbl = await createAxisLabel(
          root,
          formatTickNumber(val),
          fonts.regular,
          labelFontSize,
          axisTextPaint,
          tokens,
          "font/size/xs",
          "font/weight/normal"
        );
        vLbl.name = `Value Label ${val}`;
        vLbl.textAlignHorizontal = "CENTER";
        vLbl.x = Math.round(Math.max(4, Math.min(cfg.width - 4 - vLbl.width, vx - vLbl.width / 2)));
        vLbl.y = Math.round(xLabelTop);
        maxXLabelBottom = Math.max(maxXLabelBottom, vLbl.y + vLbl.height);
        labelGroupNodes.push(vLbl);
      }
      if (cfg.yAxis.showAxisLine) {
        gridGroupNodes.push(
          await createLineVector(
            root,
            "Value-Axis Line",
            plot.left,
            plot.bottom,
            plot.right,
            plot.bottom,
            axisPrimaryPaint,
            axisWeightVal,
            "chart/axis/border/width",
            [],
            tokens
          )
        );
      }
      if (cfg.xAxis.showAxisLine) {
        gridGroupNodes.push(
          await createLineVector(
            root,
            "Category-Axis Line",
            plot.left,
            plot.top,
            plot.left,
            plot.bottom,
            axisPrimaryPaint,
            axisWeightVal,
            "chart/axis/border/width",
            [],
            tokens
          )
        );
      }
      const scaleTickReserve = cfg.xAxis.showScaleLine ? scaleTickLen : 0;
      for (let i = 0; i < catCount; i++) {
        const cy = getCategoryY(i, catCount, plot, true, padY);
        if (cfg.xAxis.showGrid && i < catCount - 1) {
          const nextCy = getCategoryY(i + 1, catCount, plot, true, padY);
          const gy = (cy + nextCy) / 2;
          if (gy > plot.top + 1 && gy < plot.bottom - 1) {
            gridGroupNodes.push(
              await createLineVector(
                root,
                `Grid Y-${i}`,
                plot.left,
                gy,
                plot.right,
                gy,
                axisSecondaryPaint,
                gridWeightVal,
                "chart/grid/border/width",
                cfg.yAxis.gridDashed ? dashArr : [],
                tokens
              )
            );
          }
        }
        if (cfg.xAxis.showScaleLine) {
          gridGroupNodes.push(
            await createLineVector(
              root,
              `Category Tick-${i}`,
              plot.left - scaleTickLen,
              cy,
              plot.left,
              cy,
              axisPrimaryPaint,
              axisWeightVal,
              "chart/axis/border/width",
              [],
              tokens
            )
          );
        }
        const xLbl = await createAxisLabel(
          root,
          categories[i],
          fonts.regular,
          labelFontSize,
          axisTextPaint,
          tokens,
          "font/size/xs",
          "font/weight/normal"
        );
        xLbl.name = `Category Label ${categories[i]}`;
        xLbl.textAlignHorizontal = "RIGHT";
        xLbl.x = Math.round(Math.max(4, plot.left - yLabelGap - scaleTickReserve - xLbl.width));
        xLbl.y = Math.round(cy - xLbl.height / 2);
        minYLabelX = Math.min(minYLabelX, xLbl.x);
        minYLabelTop = Math.min(minYLabelTop, xLbl.y);
        labelGroupNodes.push(xLbl);
      }
    } else {
      for (let i = 0; i < tickCount; i++) {
        const val = leftScale.ticks[i];
        const y = valueToY(val, leftScale, plot);
        const isBottom = i === 0;
        if (isBottom && cfg.xAxis.showAxisLine) {
          gridGroupNodes.push(
            await createLineVector(
              root,
              "X-Axis Line",
              plot.left,
              y,
              plot.right,
              y,
              axisPrimaryPaint,
              axisWeightVal,
              "chart/axis/border/width",
              [],
              tokens
            )
          );
        } else if (cfg.yAxis.showGrid) {
          gridGroupNodes.push(
            await createLineVector(
              root,
              `Grid Y-${i}`,
              plot.left,
              y,
              plot.right,
              y,
              axisSecondaryPaint,
              gridWeightVal,
              "chart/grid/border/width",
              cfg.yAxis.gridDashed ? dashArr : [],
              tokens
            )
          );
        }
        const yLbl = await createAxisLabel(
          root,
          formatTickNumber(val),
          fonts.regular,
          labelFontSize,
          axisTextPaint,
          tokens,
          "font/size/xs",
          "font/weight/normal"
        );
        yLbl.name = `Y Label ${val}`;
        yLbl.textAlignHorizontal = "RIGHT";
        yLbl.x = Math.round(plot.left - yLabelGap - yLbl.width);
        yLbl.y = Math.round(y - yLbl.height / 2);
        minYLabelX = Math.min(minYLabelX, yLbl.x);
        minYLabelTop = Math.min(minYLabelTop, yLbl.y);
        labelGroupNodes.push(yLbl);
        if (rightScale && cfg.zAxis.enabled && i < rightScale.ticks.length) {
          const zVal = rightScale.ticks[i];
          const zLbl = await createAxisLabel(
            root,
            formatTickNumber(zVal),
            fonts.regular,
            labelFontSize,
            axisTextPaint,
            tokens,
            "font/size/xs",
            "font/weight/normal"
          );
          zLbl.name = `Z Label ${zVal}`;
          zLbl.x = Math.round(plot.right + yLabelGap);
          zLbl.y = Math.round(y - zLbl.height / 2);
          minYLabelTop = Math.min(minYLabelTop, zLbl.y);
          labelGroupNodes.push(zLbl);
        }
      }
      if (cfg.yAxis.showAxisLine) {
        gridGroupNodes.push(
          await createLineVector(
            root,
            "Y-Axis Line",
            plot.left,
            plot.top,
            plot.left,
            plot.bottom,
            axisPrimaryPaint,
            axisWeightVal,
            "chart/axis/border/width",
            [],
            tokens
          )
        );
      }
      if (cfg.zAxis.enabled && rightScale) {
        gridGroupNodes.push(
          await createLineVector(
            root,
            "Z-Axis Line",
            plot.right,
            plot.top,
            plot.right,
            plot.bottom,
            axisPrimaryPaint,
            axisWeightVal,
            "chart/axis/border/width",
            [],
            tokens
          )
        );
      }
      for (let i = 0; i < catCount; i++) {
        const cx = getCategoryX(i, catCount, plot, true, padX);
        if (cfg.xAxis.showGrid) {
          let gx = null;
          if (isBarLike) {
            if (i < catCount - 1) {
              const nextCx = getCategoryX(i + 1, catCount, plot, true, padX);
              gx = (cx + nextCx) / 2;
            }
          } else {
            gx = cx;
          }
          if (gx !== null && gx > plot.left + 1 && gx < plot.right - 1) {
            gridGroupNodes.push(
              await createLineVector(
                root,
                `Grid X-${i}`,
                gx,
                plot.top,
                gx,
                plot.bottom,
                axisSecondaryPaint,
                gridWeightVal,
                "chart/grid/border/width",
                cfg.yAxis.gridDashed ? dashArr : [],
                tokens
              )
            );
          }
        }
        if (cfg.xAxis.showScaleLine) {
          gridGroupNodes.push(
            await createLineVector(
              root,
              `X Tick-${i}`,
              cx,
              plot.bottom,
              cx,
              plot.bottom + scaleTickLen,
              axisPrimaryPaint,
              axisWeightVal,
              "chart/axis/border/width",
              [],
              tokens
            )
          );
        }
        const xLbl = await createAxisLabel(
          root,
          categories[i],
          fonts.regular,
          labelFontSize,
          axisTextPaint,
          tokens,
          "font/size/xs",
          "font/weight/normal"
        );
        xLbl.name = `X Label ${categories[i]}`;
        xLbl.textAlignHorizontal = "CENTER";
        const clampedX = Math.max(
          4,
          Math.min(cfg.width - 4 - xLbl.width, cx - xLbl.width / 2)
        );
        xLbl.x = Math.round(clampedX);
        xLbl.y = Math.round(xLabelTop);
        maxXLabelBottom = Math.max(maxXLabelBottom, xLbl.y + xLbl.height);
        labelGroupNodes.push(xLbl);
      }
    }
    const axisGap = Math.max(0, Number.isFinite(cfg.legend.axisGap) ? cfg.legend.axisGap : effScale === "1k" ? 8 : 16);
    const hasTopLegend = cfg.legend.enabled && cfg.legend.position !== "bottom-center";
    const topGap = hasTopLegend ? axisGap : effScale === "1k" ? 8 : 16;
    const axisVisualTop = isHorizontalBar ? plot.top : Math.min(
      plot.top,
      Number.isFinite(minYLabelTop) ? minYLabelTop : plot.top - Math.ceil(labelFontSize * 0.58)
    );
    let unitLRight = plot.left;
    if (cfg.yAxis.unit) {
      const unitL = await createAxisLabel(
        root,
        cfg.yAxis.unit,
        fonts.regular,
        labelFontSize,
        axisTextPaint,
        tokens,
        "font/size/xs",
        "font/weight/normal"
      );
      unitL.name = "Y Unit";
      unitL.textAlignHorizontal = "LEFT";
      unitL.x = Math.round(Number.isFinite(minYLabelX) ? minYLabelX : padOuter);
      unitL.y = Math.round(Math.max(4, axisVisualTop - topGap - unitL.height));
      unitLRight = unitL.x + unitL.width;
      labelGroupNodes.push(unitL);
    }
    if (!isHorizontalBar && cfg.zAxis.enabled && cfg.zAxis.unit) {
      const unitR = await createAxisLabel(
        root,
        cfg.zAxis.unit,
        fonts.regular,
        labelFontSize,
        axisTextPaint,
        tokens,
        "font/size/xs",
        "font/weight/normal"
      );
      unitR.name = "Z Unit";
      unitR.x = Math.round(plot.right + yLabelGap);
      unitR.y = Math.round(Math.max(4, axisVisualTop - topGap - unitR.height));
      labelGroupNodes.push(unitR);
    }
    if (gridGroupNodes.length > 0) {
      const g = figma.group(gridGroupNodes, root);
      g.name = "Axis & Grid";
    }
    if (labelGroupNodes.length > 0) {
      const g = figma.group(labelGroupNodes, root);
      g.name = "Axis Labels";
    }
    const seriesGroupNodes = [];
    if (cfg.chartType === "bar") {
      const sCount = Math.max(1, cfg.series.length);
      const radiusToken = cfg.barStyle.barRadius === "none" ? null : `radius/${cfg.barStyle.barRadius}`;
      const radiusVal = radiusToken ? tokens.getFallbackFloat(radiusToken, effScale) : 0;
      if (isHorizontalBar) {
        const slotH = getBarSlotHeight(catCount, plot, padY);
        const totalGroupH = slotH * Math.max(0.2, Math.min(0.88, cfg.barStyle.barWidthRatio));
        const gap = sCount > 1 ? Math.min(cfg.barStyle.barGroupGap, totalGroupH * 0.25) : 0;
        const barH = Math.max(4, (totalGroupH - gap * (sCount - 1)) / sCount);
        const zeroX = Math.max(plot.left, Math.min(plot.right, valueToX(0, leftScale, plot)));
        for (let sIdx = 0; sIdx < cfg.series.length; sIdx++) {
          const s = cfg.series[sIdx];
          const barNodes = [];
          const fillPaint = await makeSeriesBarPaint(s, sIdx, cfg.barStyle.barFill, tokens, "horizontal");
          for (let i = 0; i < catCount; i++) {
            const val = (_b = s.values[i]) != null ? _b : 0;
            const valX = valueToX(val, leftScale, plot);
            const cy = getCategoryY(i, catCount, plot, true, padY);
            const startY = cy - totalGroupH / 2 + sIdx * (barH + gap);
            const rectW = Math.max(2, Math.abs(valX - zeroX));
            const rectX = val >= 0 ? zeroX : zeroX - rectW;
            const rect = figma.createRectangle();
            rect.name = `${s.name}-${categories[i]}`;
            rect.resizeWithoutConstraints(rectW, barH);
            rect.x = rectX;
            rect.y = startY;
            rect.fills = [fillPaint];
            if (radiusToken) {
              if (val >= 0) {
                rect.topRightRadius = radiusVal;
                rect.bottomRightRadius = radiusVal;
                await tokens.bindField(rect, "topRightRadius", radiusToken);
                await tokens.bindField(rect, "bottomRightRadius", radiusToken);
              } else {
                rect.topLeftRadius = radiusVal;
                rect.bottomLeftRadius = radiusVal;
                await tokens.bindField(rect, "topLeftRadius", radiusToken);
                await tokens.bindField(rect, "bottomLeftRadius", radiusToken);
              }
            }
            root.appendChild(rect);
            barNodes.push(rect);
            if (cfg.barStyle.showDataLabels) {
              const dl = await createAxisLabel(
                root,
                formatTickNumber(val),
                fonts.medium,
                labelFontSize,
                textPrimaryPaint,
                tokens,
                "font/size/xs",
                "font/weight/medium"
              );
              dl.name = `Value ${val}`;
              dl.x = Math.round(val >= 0 ? rectX + rectW + 6 : rectX - dl.width - 6);
              dl.y = Math.round(startY + barH / 2 - dl.height / 2);
              barNodes.push(dl);
            }
          }
          if (barNodes.length > 0) {
            const sg = figma.group(barNodes, root);
            sg.name = `Series - ${s.name}`;
            seriesGroupNodes.push(sg);
          }
        }
      } else {
        const slotW = getBarSlotWidth(catCount, plot, padX);
        const totalGroupW = slotW * Math.max(0.2, Math.min(0.88, cfg.barStyle.barWidthRatio));
        const gap = sCount > 1 ? Math.min(cfg.barStyle.barGroupGap, totalGroupW * 0.25) : 0;
        const barW = Math.max(4, (totalGroupW - gap * (sCount - 1)) / sCount);
        for (let sIdx = 0; sIdx < cfg.series.length; sIdx++) {
          const s = cfg.series[sIdx];
          const scale = s.yAxis === "right" && rightScale ? rightScale : leftScale;
          const zeroY = Math.max(plot.top, Math.min(plot.bottom, valueToY(0, scale, plot)));
          const barNodes = [];
          const fillPaint = await makeSeriesBarPaint(s, sIdx, cfg.barStyle.barFill, tokens, "vertical");
          for (let i = 0; i < catCount; i++) {
            const val = (_c = s.values[i]) != null ? _c : 0;
            const valY = valueToY(val, scale, plot);
            const cx = getCategoryX(i, catCount, plot, true, padX);
            const startX = cx - totalGroupW / 2 + sIdx * (barW + gap);
            const rectH = Math.max(2, Math.abs(zeroY - valY));
            const rectY = val >= 0 ? zeroY - rectH : zeroY;
            const rect = figma.createRectangle();
            rect.name = `${s.name}-${categories[i]}`;
            rect.resizeWithoutConstraints(barW, rectH);
            rect.x = startX;
            rect.y = rectY;
            rect.fills = [fillPaint];
            if (radiusToken) {
              if (val >= 0) {
                rect.topLeftRadius = radiusVal;
                rect.topRightRadius = radiusVal;
                await tokens.bindField(rect, "topLeftRadius", radiusToken);
                await tokens.bindField(rect, "topRightRadius", radiusToken);
              } else {
                rect.bottomLeftRadius = radiusVal;
                rect.bottomRightRadius = radiusVal;
                await tokens.bindField(rect, "bottomLeftRadius", radiusToken);
                await tokens.bindField(rect, "bottomRightRadius", radiusToken);
              }
            }
            root.appendChild(rect);
            barNodes.push(rect);
            if (cfg.barStyle.showDataLabels) {
              const dl = await createAxisLabel(
                root,
                formatTickNumber(val),
                fonts.medium,
                labelFontSize,
                textPrimaryPaint,
                tokens,
                "font/size/xs",
                "font/weight/medium"
              );
              dl.name = `Value ${val}`;
              dl.x = Math.round(startX + barW / 2 - dl.width / 2);
              dl.y = Math.round(val >= 0 ? rectY - dl.height - 4 : rectY + rectH + 4);
              barNodes.push(dl);
            }
          }
          if (barNodes.length > 0) {
            const sg = figma.group(barNodes, root);
            sg.name = `Series - ${s.name}`;
            seriesGroupNodes.push(sg);
          }
        }
      }
    } else if (cfg.chartType === "stacked-bar") {
      const radiusToken = cfg.barStyle.barRadius === "none" ? null : `radius/${cfg.barStyle.barRadius}`;
      const radiusVal = radiusToken ? tokens.getFallbackFloat(radiusToken, effScale) : 0;
      const posAcc = new Array(catCount).fill(0);
      const negAcc = new Array(catCount).fill(0);
      const posTopIdx = new Array(catCount).fill(-1);
      for (let i = 0; i < catCount; i++) {
        for (let sIdx = cfg.series.length - 1; sIdx >= 0; sIdx--) {
          if (((_d = cfg.series[sIdx].values[i]) != null ? _d : 0) > 0) {
            posTopIdx[i] = sIdx;
            break;
          }
        }
      }
      if (isHorizontalBar) {
        const slotH = getBarSlotHeight(catCount, plot, padY);
        const barH = Math.max(6, slotH * Math.max(0.2, Math.min(0.82, cfg.barStyle.barWidthRatio)));
        const zeroX = Math.max(plot.left, Math.min(plot.right, valueToX(0, leftScale, plot)));
        for (let sIdx = 0; sIdx < cfg.series.length; sIdx++) {
          const s = cfg.series[sIdx];
          const fillPaint = await makeSeriesBarPaint(s, sIdx, cfg.barStyle.barFill, tokens, "horizontal");
          const barNodes = [];
          for (let i = 0; i < catCount; i++) {
            const val = (_e = s.values[i]) != null ? _e : 0;
            if (val === 0) continue;
            const cy = getCategoryY(i, catCount, plot, true, padY);
            const startY = cy - barH / 2;
            let rectX;
            let rectW;
            if (val > 0) {
              const prevSum = posAcc[i];
              const nextSum = prevSum + val;
              posAcc[i] = nextSum;
              const xLeft = valueToX(prevSum, leftScale, plot);
              const xRight = valueToX(nextSum, leftScale, plot);
              rectX = xLeft;
              rectW = Math.max(2, xRight - xLeft);
            } else {
              const prevSum = negAcc[i];
              const nextSum = prevSum + val;
              negAcc[i] = nextSum;
              const xRight = valueToX(prevSum, leftScale, plot);
              const xLeft = valueToX(nextSum, leftScale, plot);
              rectX = xLeft;
              rectW = Math.max(2, xRight - xLeft);
            }
            const rect = figma.createRectangle();
            rect.name = `${s.name}-${categories[i]}`;
            rect.resizeWithoutConstraints(rectW, barH);
            rect.x = rectX;
            rect.y = startY;
            rect.fills = [fillPaint];
            if (radiusToken && val > 0 && sIdx === posTopIdx[i]) {
              rect.topRightRadius = radiusVal;
              rect.bottomRightRadius = radiusVal;
              await tokens.bindField(rect, "topRightRadius", radiusToken);
              await tokens.bindField(rect, "bottomRightRadius", radiusToken);
            }
            root.appendChild(rect);
            barNodes.push(rect);
          }
          if (barNodes.length > 0) {
            const sg = figma.group(barNodes, root);
            sg.name = `Series - ${s.name}`;
            seriesGroupNodes.push(sg);
          }
        }
        if (cfg.barStyle.showDataLabels) {
          const lblNodes = [];
          for (let i = 0; i < catCount; i++) {
            const total = posAcc[i];
            const cy = getCategoryY(i, catCount, plot, true, padY);
            const rightX = valueToX(total, leftScale, plot);
            const dl = await createAxisLabel(
              root,
              formatTickNumber(total),
              fonts.medium,
              labelFontSize,
              textPrimaryPaint,
              tokens,
              "font/size/xs",
              "font/weight/medium"
            );
            dl.name = `Stack Total ${total}`;
            dl.x = Math.round(Math.max(zeroX, rightX) + 6);
            dl.y = Math.round(cy - dl.height / 2);
            lblNodes.push(dl);
          }
          if (lblNodes.length > 0) {
            const g = figma.group(lblNodes, root);
            g.name = "Stack Totals";
            seriesGroupNodes.push(g);
          }
        }
      } else {
        const slotW = getBarSlotWidth(catCount, plot, padX);
        const barW = Math.max(6, slotW * Math.max(0.2, Math.min(0.82, cfg.barStyle.barWidthRatio)));
        const zeroY = Math.max(plot.top, Math.min(plot.bottom, valueToY(0, leftScale, plot)));
        for (let sIdx = 0; sIdx < cfg.series.length; sIdx++) {
          const s = cfg.series[sIdx];
          const fillPaint = await makeSeriesBarPaint(s, sIdx, cfg.barStyle.barFill, tokens, "vertical");
          const barNodes = [];
          for (let i = 0; i < catCount; i++) {
            const val = (_f = s.values[i]) != null ? _f : 0;
            if (val === 0) continue;
            const cx = getCategoryX(i, catCount, plot, true, padX);
            const startX = cx - barW / 2;
            let rectY;
            let rectH;
            if (val > 0) {
              const prevSum = posAcc[i];
              const nextSum = prevSum + val;
              posAcc[i] = nextSum;
              const yBot = valueToY(prevSum, leftScale, plot);
              const yTop = valueToY(nextSum, leftScale, plot);
              rectY = yTop;
              rectH = Math.max(2, yBot - yTop);
            } else {
              const prevSum = negAcc[i];
              const nextSum = prevSum + val;
              negAcc[i] = nextSum;
              const yTop = valueToY(prevSum, leftScale, plot);
              const yBot = valueToY(nextSum, leftScale, plot);
              rectY = yTop;
              rectH = Math.max(2, yBot - yTop);
            }
            const rect = figma.createRectangle();
            rect.name = `${s.name}-${categories[i]}`;
            rect.resizeWithoutConstraints(barW, rectH);
            rect.x = startX;
            rect.y = rectY;
            rect.fills = [fillPaint];
            if (radiusToken && val > 0 && sIdx === posTopIdx[i]) {
              rect.topLeftRadius = radiusVal;
              rect.topRightRadius = radiusVal;
              await tokens.bindField(rect, "topLeftRadius", radiusToken);
              await tokens.bindField(rect, "topRightRadius", radiusToken);
            }
            root.appendChild(rect);
            barNodes.push(rect);
          }
          if (barNodes.length > 0) {
            const sg = figma.group(barNodes, root);
            sg.name = `Series - ${s.name}`;
            seriesGroupNodes.push(sg);
          }
        }
        if (cfg.barStyle.showDataLabels) {
          const lblNodes = [];
          for (let i = 0; i < catCount; i++) {
            const total = posAcc[i];
            const cx = getCategoryX(i, catCount, plot, true, padX);
            const topY = valueToY(total, leftScale, plot);
            const dl = await createAxisLabel(
              root,
              formatTickNumber(total),
              fonts.medium,
              labelFontSize,
              textPrimaryPaint,
              tokens,
              "font/size/xs",
              "font/weight/medium"
            );
            dl.name = `Stack Total ${total}`;
            dl.x = Math.round(cx - dl.width / 2);
            dl.y = Math.round(Math.min(zeroY, topY) - dl.height - 4);
            lblNodes.push(dl);
          }
          if (lblNodes.length > 0) {
            const g = figma.group(lblNodes, root);
            g.name = "Stack Totals";
            seriesGroupNodes.push(g);
          }
        }
      }
    } else {
      const isArea = cfg.chartType === "area" || cfg.lineStyle.areaFill;
      const dotDia = cfg.lineStyle.dotSize === "large" ? effScale === "1k" ? 8 : 14 : effScale === "1k" ? 6 : 10;
      const decoBgPaint = await tokens.makeSolidPaint("surface/decoration/background");
      for (let sIdx = 0; sIdx < cfg.series.length; sIdx++) {
        const s = cfg.series[sIdx];
        const scale = s.yAxis === "right" && rightScale ? rightScale : leftScale;
        const points = [];
        for (let i = 0; i < catCount; i++) {
          const val = (_g = s.values[i]) != null ? _g : 0;
          points.push({
            x: getCategoryX(i, catCount, plot, true, padX),
            y: valueToY(val, scale, plot)
          });
        }
        const singleSeriesNodes = [];
        const solidSeriesPaint = await makeSeriesSolidPaint(s, sIdx, tokens);
        if (isArea && points.length >= 2) {
          const baseVal = scale.min <= 0 && scale.max >= 0 ? 0 : scale.min;
          const baseY = valueToY(baseVal, scale, plot);
          const areaD = buildAreaPathData(points, baseY, cfg.lineStyle.smooth, plot.top, plot.bottom);
          const areaVec = figma.createVector();
          areaVec.name = `${s.name} Area`;
          areaVec.vectorPaths = [{ windingRule: "NONZERO", data: areaD }];
          areaVec.strokes = [];
          areaVec.fills = [await makeSeriesAreaPaint(s, sIdx, cfg.lineStyle.areaOpacity, tokens)];
          root.appendChild(areaVec);
          singleSeriesNodes.push(areaVec);
        }
        if (points.length >= 2) {
          const lineD = buildVectorPathData(points, cfg.lineStyle.smooth, plot.top, plot.bottom);
          const lineVec = figma.createVector();
          lineVec.name = `${s.name} Line`;
          lineVec.vectorPaths = [{ windingRule: "NONE", data: lineD }];
          lineVec.fills = [];
          lineVec.strokes = [solidSeriesPaint];
          lineVec.strokeWeight = lineWeightVal;
          lineVec.strokeCap = "ROUND";
          lineVec.strokeJoin = cfg.lineStyle.smooth ? "ROUND" : "MITER";
          if (s.dashed) {
            lineVec.dashPattern = effScale === "1k" ? [5, 5] : [8, 8];
          }
          root.appendChild(lineVec);
          await tokens.bindField(lineVec, "strokeWeight", "chart/line/width");
          singleSeriesNodes.push(lineVec);
        }
        if (cfg.lineStyle.dotStyle !== "none") {
          for (let i = 0; i < points.length; i++) {
            const pt = points[i];
            const dot = figma.createEllipse();
            dot.name = `Point-${i + 1}`;
            dot.resizeWithoutConstraints(dotDia, dotDia);
            dot.x = pt.x - dotDia / 2;
            dot.y = pt.y - dotDia / 2;
            if (cfg.lineStyle.dotStyle === "hollow") {
              dot.fills = [decoBgPaint];
              dot.strokes = [solidSeriesPaint];
              dot.strokeWeight = effScale === "1k" ? 2 : 3;
              await tokens.bindField(dot, "strokeWeight", "chart/line/width");
            } else {
              dot.fills = [solidSeriesPaint];
              dot.strokes = [decoBgPaint];
              dot.strokeWeight = effScale === "1k" ? 1 : 2;
              await tokens.bindField(dot, "strokeWeight", "border/width/base");
            }
            root.appendChild(dot);
            singleSeriesNodes.push(dot);
          }
        }
        if (cfg.lineStyle.showDataLabels) {
          for (let i = 0; i < points.length; i++) {
            const pt = points[i];
            const val = (_h = s.values[i]) != null ? _h : 0;
            const dl = await createAxisLabel(
              root,
              formatTickNumber(val),
              fonts.medium,
              labelFontSize,
              textPrimaryPaint,
              tokens,
              "font/size/xs",
              "font/weight/medium"
            );
            dl.name = `Value ${val}`;
            dl.x = Math.round(pt.x - dl.width / 2);
            dl.y = Math.round(pt.y - dl.height - dotDia / 2 - 4);
            singleSeriesNodes.push(dl);
          }
        }
        if (singleSeriesNodes.length > 0) {
          const sg = figma.group(singleSeriesNodes, root);
          sg.name = `Series - ${s.name}`;
          seriesGroupNodes.push(sg);
        }
      }
    }
    if (seriesGroupNodes.length > 0) {
      const dg = figma.group(seriesGroupNodes, root);
      dg.name = "Series";
    }
    if (cfg.legend.enabled && cfg.series.length > 0) {
      const legendFrame = figma.createFrame();
      legendFrame.name = "Legend";
      legendFrame.fills = [];
      legendFrame.layoutMode = "HORIZONTAL";
      legendFrame.primaryAxisSizingMode = "AUTO";
      legendFrame.counterAxisSizingMode = "AUTO";
      legendFrame.counterAxisAlignItems = "CENTER";
      legendFrame.itemSpacing = effScale === "1k" ? 12 : 24;
      await tokens.bindField(legendFrame, "itemSpacing", "spacing/gap/base");
      for (let sIdx = 0; sIdx < cfg.series.length; sIdx++) {
        const s = cfg.series[sIdx];
        const itemFrame = figma.createFrame();
        itemFrame.name = `Legend - ${s.name}`;
        itemFrame.fills = [];
        itemFrame.layoutMode = "HORIZONTAL";
        itemFrame.primaryAxisSizingMode = "AUTO";
        itemFrame.counterAxisSizingMode = "AUTO";
        itemFrame.counterAxisAlignItems = "CENTER";
        itemFrame.itemSpacing = effScale === "1k" ? 6 : 12;
        await tokens.bindField(itemFrame, "itemSpacing", "spacing/gap/xxs");
        const swatchPaint = await makeSeriesSolidPaint(s, sIdx, tokens);
        const swRadius = Math.max(0, Number.isFinite(cfg.legend.swatchRadius) ? cfg.legend.swatchRadius : 0);
        if (cfg.legend.swatch === "line") {
          const bar = figma.createRectangle();
          bar.name = "Swatch";
          const swW = Math.max(4, cfg.legend.lineLength);
          const swH = Math.max(1, cfg.legend.lineThickness);
          bar.resizeWithoutConstraints(swW, swH);
          bar.fills = [swatchPaint];
          bar.cornerRadius = swRadius;
          if (swRadius === 0) {
            await tokens.bindField(bar, "cornerRadius", "radius/none");
          }
          itemFrame.appendChild(bar);
        } else if (cfg.legend.swatch === "dot") {
          const dot = figma.createEllipse();
          dot.name = "Swatch";
          const swD = Math.max(2, cfg.legend.dotSize);
          dot.resizeWithoutConstraints(swD, swD);
          dot.fills = [swatchPaint];
          itemFrame.appendChild(dot);
        } else {
          const sq = figma.createRectangle();
          sq.name = "Swatch";
          const swW = Math.max(2, cfg.legend.squareWidth);
          const swH = Math.max(2, cfg.legend.squareHeight);
          sq.resizeWithoutConstraints(swW, swH);
          sq.fills = [swatchPaint];
          sq.cornerRadius = swRadius;
          if (swRadius === 0) {
            await tokens.bindField(sq, "cornerRadius", "radius/none");
          }
          itemFrame.appendChild(sq);
        }
        const lTxt = figma.createText();
        lTxt.fontName = fonts.regular;
        lTxt.characters = s.name;
        lTxt.fontSize = labelFontSize;
        lTxt.lineHeight = { unit: "PERCENT", value: 115 };
        lTxt.fills = [axisTextPaint];
        await tokens.bindTextStyleProps(lTxt, "font/size/xs", "font/weight/normal");
        itemFrame.appendChild(lTxt);
        legendFrame.appendChild(itemFrame);
      }
      root.appendChild(legendFrame);
      if (cfg.legend.position === "top-right") {
        legendFrame.x = Math.round(Math.max(plot.left, plot.right - legendFrame.width));
        legendFrame.y = Math.round(Math.max(4, axisVisualTop - axisGap - legendFrame.height));
      } else if (cfg.legend.position === "top-left") {
        const leftStart = cfg.yAxis.unit ? Math.max(plot.left, unitLRight + (effScale === "1k" ? 12 : 24)) : plot.left;
        legendFrame.x = Math.round(leftStart);
        legendFrame.y = Math.round(Math.max(4, axisVisualTop - axisGap - legendFrame.height));
      } else {
        legendFrame.x = Math.round(plot.left + (plot.width - legendFrame.width) / 2);
        legendFrame.y = Math.round(Math.min(cfg.height - legendFrame.height - 4, maxXLabelBottom + axisGap));
      }
    }
    if (cfg.tooltip.enabled && catCount > 0) {
      const activeIdx = Math.max(0, Math.min(catCount - 1, Math.round(cfg.tooltip.activeIndex)));
      const activeX = getCategoryX(activeIdx, catCount, plot, true, padX);
      const activeY = getCategoryY(activeIdx, catCount, plot, true, padY);
      if (cfg.tooltip.showIndicatorLine) {
        const dividerPaint = await tokens.makeSolidPaint("surface/divider/color");
        await createLineVector(
          root,
          "Tooltip Indicator",
          isHorizontalBar ? plot.left : activeX,
          isHorizontalBar ? activeY : plot.top,
          isHorizontalBar ? plot.right : activeX,
          isHorizontalBar ? activeY : plot.bottom,
          dividerPaint,
          effScale === "1k" ? 1 : 2,
          "border/width/base",
          effScale === "1k" ? [4, 4] : [6, 6],
          tokens
        );
      }
      const tt = figma.createFrame();
      tt.name = "Tooltip";
      tt.layoutMode = "VERTICAL";
      tt.primaryAxisSizingMode = "AUTO";
      tt.counterAxisSizingMode = "AUTO";
      tt.itemSpacing = effScale === "1k" ? 4 : 6;
      tt.paddingTop = effScale === "1k" ? 6 : 12;
      tt.paddingBottom = effScale === "1k" ? 6 : 12;
      tt.paddingLeft = effScale === "1k" ? 8 : 16;
      tt.paddingRight = effScale === "1k" ? 8 : 16;
      const ttRadius = Math.max(0, Number.isFinite(cfg.tooltip.radius) ? cfg.tooltip.radius : 0);
      tt.cornerRadius = ttRadius;
      tt.fills = [await tokens.makeSolidPaint("tooltip/background")];
      tt.strokes = [];
      await tokens.bindField(tt, "paddingTop", "spacing/padding/xxs");
      await tokens.bindField(tt, "paddingBottom", "spacing/padding/xxs");
      await tokens.bindField(tt, "paddingLeft", "spacing/padding/xs");
      await tokens.bindField(tt, "paddingRight", "spacing/padding/xs");
      await tokens.bindField(tt, "itemSpacing", "spacing/gap/xxxxs");
      if (ttRadius === 0) {
        await tokens.bindField(tt, "cornerRadius", "radius/none");
      }
      const ttHead = figma.createText();
      ttHead.fontName = fonts.medium;
      ttHead.characters = categories[activeIdx];
      ttHead.fontSize = labelFontSize;
      ttHead.lineHeight = { unit: "PERCENT", value: 115 };
      ttHead.fills = [textPrimaryPaint];
      await tokens.bindTextStyleProps(ttHead, "font/size/xs", "font/weight/medium");
      tt.appendChild(ttHead);
      const secondaryTextPaint = await tokens.makeSolidPaint("text/secondary/color");
      for (let sIdx = 0; sIdx < cfg.series.length; sIdx++) {
        const s = cfg.series[sIdx];
        const row = figma.createFrame();
        row.name = `Row - ${s.name}`;
        row.fills = [];
        row.layoutMode = "HORIZONTAL";
        row.primaryAxisSizingMode = "AUTO";
        row.counterAxisSizingMode = "AUTO";
        row.counterAxisAlignItems = "CENTER";
        row.itemSpacing = effScale === "1k" ? 6 : 12;
        await tokens.bindField(row, "itemSpacing", "spacing/gap/xxs");
        const dot = figma.createEllipse();
        const dSize = effScale === "1k" ? 6 : 10;
        dot.resizeWithoutConstraints(dSize, dSize);
        dot.fills = [await makeSeriesSolidPaint(s, sIdx, tokens)];
        row.appendChild(dot);
        const nTxt = figma.createText();
        nTxt.fontName = fonts.regular;
        nTxt.characters = s.name;
        nTxt.fontSize = labelFontSize;
        nTxt.lineHeight = { unit: "PERCENT", value: 115 };
        nTxt.fills = [secondaryTextPaint];
        await tokens.bindTextStyleProps(nTxt, "font/size/xs", "font/weight/normal");
        row.appendChild(nTxt);
        const val = (_i = s.values[activeIdx]) != null ? _i : 0;
        const unitStr = cfg.tooltip.showUnit ? (s.yAxis === "right" && cfg.zAxis.enabled && !isHorizontalBar ? cfg.zAxis.unit : cfg.yAxis.unit).replace(/[()（）]/g, "").trim() : "";
        const vTxt = figma.createText();
        vTxt.fontName = fonts.medium;
        vTxt.characters = unitStr ? `${formatTickNumber(val)} ${unitStr}` : formatTickNumber(val);
        vTxt.fontSize = labelFontSize;
        vTxt.lineHeight = { unit: "PERCENT", value: 115 };
        vTxt.fills = [textPrimaryPaint];
        await tokens.bindTextStyleProps(vTxt, "font/size/xs", "font/weight/medium");
        row.appendChild(vTxt);
        tt.appendChild(row);
      }
      root.appendChild(tt);
      const ttOffset = effScale === "1k" ? 10 : 18;
      if (isHorizontalBar) {
        const tx = Math.max(
          plot.left + 4,
          Math.min(plot.right - tt.width - 4, plot.left + plot.width * 0.55)
        );
        const placeBelow = activeY + ttOffset + tt.height <= plot.bottom;
        const rawTy = placeBelow ? activeY + ttOffset : Math.max(plot.top + 4, activeY - ttOffset - tt.height);
        tt.x = Math.round(tx);
        tt.y = Math.round(Math.max(plot.top + 4, Math.min(plot.bottom - tt.height - 4, rawTy)));
      } else {
        const placeRight = activeX + ttOffset + tt.width <= plot.right;
        const tx = placeRight ? activeX + ttOffset : Math.max(plot.left + 4, activeX - ttOffset - tt.width);
        const ty = Math.round(plot.top + (plot.height - tt.height) * 0.25);
        tt.x = Math.round(tx);
        tt.y = Math.max(plot.top + 4, Math.min(plot.bottom - tt.height - 4, ty));
      }
    }
    root.setPluginData(PLUGIN_DATA_KEY, JSON.stringify(cfg));
    root.setRelaunchData({ edit: "\u7F16\u8F91 / \u91CD\u7ED8\u56FE\u8868" });
    return root;
  }
  var PIE_HIGH_SUBTRACT_PATHS = [
    "M 310 386 L 0 386 L 0 191.9453 C 18.4767 260.3945 80.8718 310.751 155 310.751 C 229.1282 310.751 291.5233 260.3945 310 191.9453 L 310 386 Z",
    "M 96.167 0 C 49.3576 18.4879 13.3003 58.385 0 107.6572 L 0 0 L 96.167 0 Z",
    "M 310 107.6572 C 296.6997 58.385 260.6424 18.4879 213.833 0 L 310 0 L 310 107.6572 Z"
  ];
  function scaleSvgPathData(data, scale) {
    return data.replace(/-?\d*\.?\d+(?:e[+-]?\d+)?/gi, (num) => {
      const scaled = Math.round(Number(num) * scale * 1e3) / 1e3;
      return String(scaled);
    });
  }
  async function createPieCornerDecoration(parent, s, flipX, x, y, blue100Paint, strokeW, tokens) {
    const frameSize = 32 * s;
    const deco = figma.createFrame();
    deco.name = "\u88C5\u9970";
    deco.fills = [];
    deco.clipsContent = false;
    deco.resizeWithoutConstraints(frameSize, frameSize);
    deco.x = x;
    deco.y = y;
    parent.appendChild(deco);
    const specs = [
      { name: "Rectangle 34624584", size: 20, top: 12, opacity: 0.3, stroked: false },
      { name: "Rectangle 34624583", size: 10, top: 22, opacity: 1, stroked: false },
      { name: "Rectangle 34624585", size: 28, top: 4, opacity: 0.3, stroked: true }
    ];
    for (const sp of specs) {
      const k = Math.round(sp.size * s * 1e3) / 1e3;
      const vec = figma.createVector();
      vec.name = sp.name;
      vec.vectorPaths = [
        {
          windingRule: "NONZERO",
          data: flipX ? `M ${k} 0 L ${k} ${k} L 0 ${k} Z` : `M 0 0 L ${k} ${k} L 0 ${k} Z`
        }
      ];
      vec.x = flipX ? frameSize - k : 0;
      vec.y = sp.top * s;
      vec.opacity = sp.opacity;
      if (sp.stroked) {
        vec.fills = [];
        vec.strokes = [blue100Paint];
        vec.strokeWeight = strokeW;
        deco.appendChild(vec);
        await tokens.bindField(vec, "strokeWeight", "chart/legend/border/width");
        vec.strokeAlign = "OUTSIDE";
      } else {
        vec.fills = [blue100Paint];
        vec.strokes = [];
        deco.appendChild(vec);
      }
    }
    return deco;
  }
  function matchSpacingToken(px4k, kind) {
    const rounded = Math.round(px4k);
    const scaleMap = {
      4: "xxxxs",
      8: "xxxs",
      12: "xxs",
      16: "xs",
      20: "sm",
      24: "base",
      32: "ms"
    };
    const suffix = scaleMap[rounded];
    return suffix ? `spacing/${kind}/${suffix}` : null;
  }
  async function renderPieChart(root, cfg, tokens, fonts, effScale) {
    var _a, _b, _c, _d, _e, _f, _g, _h;
    const s = effScale === "1k" ? 0.5 : 1;
    const pad = cfg.showCardBg ? Math.round(32 * s) : 0;
    const availW = Math.max(80, cfg.width - pad * 2);
    const availH = Math.max(80, cfg.height - pad * 2);
    const innerRadius = Math.max(0, Math.min(0.92, Number.isFinite(cfg.pieStyle.innerRadius) ? cfg.pieStyle.innerRadius : 0.85));
    const showBg = cfg.pieStyle.showBg !== false;
    const isHighBg = showBg && cfg.pieStyle.bgStyle === "high";
    const showLegend = cfg.pieStyle.showLegend !== false;
    const legendGap = Math.max(0, Math.round(((_a = cfg.pieStyle.legendGap) != null ? _a : 24) * s));
    let pieHost = root;
    let hostW = cfg.width;
    let hostH = cfg.height;
    let pieAvailW = availW;
    let pieAvailH = availH;
    if (showLegend) {
      root.layoutMode = "HORIZONTAL";
      root.primaryAxisSizingMode = "FIXED";
      root.counterAxisSizingMode = "FIXED";
      root.primaryAxisAlignItems = "MIN";
      root.counterAxisAlignItems = "CENTER";
      root.paddingTop = pad;
      root.paddingBottom = pad;
      root.paddingLeft = pad;
      root.paddingRight = pad;
      root.itemSpacing = legendGap;
      if (cfg.showCardBg) {
        await tokens.bindField(root, "paddingTop", "spacing/padding/ms");
        await tokens.bindField(root, "paddingBottom", "spacing/padding/ms");
        await tokens.bindField(root, "paddingLeft", "spacing/padding/ms");
        await tokens.bindField(root, "paddingRight", "spacing/padding/ms");
      }
      const rootGapTok = matchSpacingToken((_b = cfg.pieStyle.legendGap) != null ? _b : 24, "gap");
      if (rootGapTok) await tokens.bindField(root, "itemSpacing", rootGapTok);
      let pieSide = availH;
      if (availW < pieSide + legendGap + Math.round(120 * s)) {
        pieSide = Math.max(80, Math.round((availW - legendGap) * 0.45));
      }
      const pieArea = figma.createFrame();
      pieArea.name = "pie";
      pieArea.layoutMode = "NONE";
      pieArea.fills = [];
      pieArea.strokes = [];
      pieArea.clipsContent = false;
      root.appendChild(pieArea);
      pieArea.layoutSizingHorizontal = "FIXED";
      pieArea.resizeWithoutConstraints(pieSide, availH);
      pieArea.layoutSizingVertical = "FILL";
      try {
        (_c = pieArea.lockAspectRatio) == null ? void 0 : _c.call(pieArea);
      } catch (e) {
      }
      pieHost = pieArea;
      hostW = pieSide;
      hostH = availH;
      pieAvailW = pieSide;
      pieAvailH = availH;
    } else {
      try {
        (_d = root.lockAspectRatio) == null ? void 0 : _d.call(root);
      } catch (e) {
      }
    }
    let pieCx;
    let pieCy;
    let pieD;
    let outerRingD;
    if (isHighBg) {
      const sc = Math.max(0.25, Math.min(pieAvailW / 310, pieAvailH / 386));
      const panelW = 310 * sc;
      const panelH = 386 * sc;
      const ox = (hostW - panelW) / 2;
      const oy = (hostH - panelH) / 2;
      pieCx = ox + 155 * sc;
      pieCy = oy + 153 * sc;
      outerRingD = 306 * sc;
      pieD = 274 * sc;
      const bgFrame = figma.createFrame();
      bgFrame.name = "bg";
      bgFrame.fills = [];
      bgFrame.clipsContent = true;
      bgFrame.resizeWithoutConstraints(panelW, panelH);
      bgFrame.x = ox;
      bgFrame.y = oy;
      pieHost.appendChild(bgFrame);
      if (showLegend) bgFrame.constraints = { horizontal: "SCALE", vertical: "SCALE" };
      const subVec = figma.createVector();
      subVec.name = "Subtract";
      subVec.vectorPaths = PIE_HIGH_SUBTRACT_PATHS.map((p) => ({
        windingRule: "NONZERO",
        data: scaleSvgPathData(p, sc)
      }));
      subVec.x = 0;
      subVec.y = 0;
      subVec.fills = [await tokens.makeSolidPaint("surface/fill/50")];
      subVec.strokes = [];
      bgFrame.appendChild(subVec);
      const barH = Math.max(1.5, 2.8 * sc);
      const barRect = figma.createRectangle();
      barRect.name = "Rectangle 34624194";
      barRect.resizeWithoutConstraints(panelW, barH);
      barRect.x = 0;
      barRect.y = panelH - barH;
      barRect.fills = [await tokens.makeCenterHighlightGradientPaint("data/blue-deep/50", "data/blue/100")];
      barRect.strokes = [];
      bgFrame.appendChild(barRect);
      const blue100Paint = await tokens.makeSolidPaint("data/blue/100");
      const cornerStrokeW = tokens.getFallbackFloat("chart/legend/border/width", effScale) || (effScale === "1k" ? 1 : 2);
      await createPieCornerDecoration(bgFrame, sc, false, 0, 354 * sc, blue100Paint, cornerStrokeW, tokens);
      await createPieCornerDecoration(bgFrame, sc, true, panelW - 32 * sc, 354 * sc, blue100Paint, cornerStrokeW, tokens);
      const outerStrokeW = tokens.getFallbackFloat("chart/pie/border/width", effScale) || (effScale === "1k" ? 2 : 4);
      const innerStrokeW = tokens.getFallbackFloat("chart/pie/outer/border/width", effScale) || (effScale === "1k" ? 3 : 6);
      const localCx = pieCx - ox;
      const localCy = pieCy - oy;
      if (innerRadius >= 0.35) {
        const discD = Math.max(20, Math.round(pieD * innerRadius * 0.9016));
        const e1 = figma.createEllipse();
        e1.name = "Ellipse 1";
        e1.resizeWithoutConstraints(discD, discD);
        e1.x = localCx - discD / 2;
        e1.y = localCy - discD / 2;
        e1.fills = [await tokens.makeSolidPaint("surface/fill/50")];
        e1.strokes = [await tokens.makeDiagonalGradientPaint("data/blue/100", "data/blue-deep/25", 0.8)];
        e1.strokeWeight = innerStrokeW;
        bgFrame.appendChild(e1);
        await tokens.bindField(e1, "strokeWeight", "chart/pie/outer/border/width");
        e1.strokeAlign = "INSIDE";
      }
      const e2 = figma.createEllipse();
      e2.name = "Ellipse 2";
      e2.resizeWithoutConstraints(outerRingD, outerRingD);
      e2.x = localCx - outerRingD / 2;
      e2.y = localCy - outerRingD / 2;
      e2.fills = [];
      e2.strokes = [await tokens.makeDiagonalGradientPaint("data/blue/100", "data/blue-deep/50", 0.5)];
      e2.strokeWeight = outerStrokeW;
      bgFrame.appendChild(e2);
      await tokens.bindField(e2, "strokeWeight", "chart/pie/border/width");
      e2.strokeAlign = "INSIDE";
    } else {
      const D = Math.max(80, Math.min(pieAvailW, pieAvailH));
      pieCx = hostW / 2;
      pieCy = hostH / 2;
      outerRingD = D;
      pieD = showBg ? D * (274 / 300) : D;
      if (showBg) {
        const bgNodes = [];
        const outerStrokeW = tokens.getFallbackFloat("chart/pie/border/width", effScale) || (effScale === "1k" ? 2 : 4);
        const innerStrokeW = tokens.getFallbackFloat("chart/pie/outer/border/width", effScale) || (effScale === "1k" ? 3 : 6);
        let e1Ref = null;
        if (innerRadius >= 0.35) {
          const discD = Math.max(20, Math.round(pieD * innerRadius * 0.9016));
          const e1 = figma.createEllipse();
          e1.name = "Ellipse 1";
          e1.resizeWithoutConstraints(discD, discD);
          e1.x = pieCx - discD / 2;
          e1.y = pieCy - discD / 2;
          e1.fills = [await tokens.makeSolidPaint("surface/fill/50")];
          e1.strokes = [await tokens.makeDiagonalGradientPaint("data/blue/100", "data/blue-deep/25", 0.8)];
          e1.strokeWeight = innerStrokeW;
          pieHost.appendChild(e1);
          await tokens.bindField(e1, "strokeWeight", "chart/pie/outer/border/width");
          e1.strokeAlign = "INSIDE";
          if (showLegend) e1.constraints = { horizontal: "SCALE", vertical: "SCALE" };
          e1Ref = e1;
          bgNodes.push(e1);
        }
        const e2 = figma.createEllipse();
        e2.name = "Ellipse 2";
        e2.resizeWithoutConstraints(outerRingD, outerRingD);
        e2.x = pieCx - outerRingD / 2;
        e2.y = pieCy - outerRingD / 2;
        e2.fills = [];
        e2.strokes = [await tokens.makeDiagonalGradientPaint("data/blue/100", "data/blue-deep/50", 0.5)];
        e2.strokeWeight = outerStrokeW;
        pieHost.appendChild(e2);
        await tokens.bindField(e2, "strokeWeight", "chart/pie/border/width");
        e2.strokeAlign = "INSIDE";
        if (showLegend) e2.constraints = { horizontal: "SCALE", vertical: "SCALE" };
        bgNodes.push(e2);
        if (bgNodes.length > 0) {
          const bgGroup = figma.group(bgNodes, pieHost);
          bgGroup.name = "bg";
          if (e1Ref) e1Ref.strokeAlign = "INSIDE";
          e2.strokeAlign = "INSIDE";
        }
      }
    }
    const sliceValues = cfg.series.map((sr) => {
      var _a2;
      return Math.max(0, Number((_a2 = sr.values[0]) != null ? _a2 : 0));
    });
    const slices = computePieSlices(sliceValues, cfg.pieStyle.startAngle, cfg.pieStyle.sliceGap);
    const pieNodes = [];
    for (const sl of slices) {
      const sr = cfg.series[sl.seriesIndex];
      if (!sr) continue;
      const arc = figma.createEllipse();
      arc.name = sr.name || `\u7CFB\u5217 ${sl.seriesIndex + 1}`;
      arc.resizeWithoutConstraints(pieD, pieD);
      arc.x = pieCx - pieD / 2;
      arc.y = pieCy - pieD / 2;
      arc.arcData = {
        startingAngle: sl.startingAngle,
        endingAngle: sl.endingAngle,
        innerRadius
      };
      arc.strokes = [];
      arc.fills = [await makeSeriesSolidPaint(sr, sl.seriesIndex, tokens)];
      pieHost.appendChild(arc);
      if (showLegend) arc.constraints = { horizontal: "SCALE", vertical: "SCALE" };
      pieNodes.push(arc);
    }
    if (pieNodes.length > 0) {
      const pieGroup = figma.group(pieNodes, pieHost);
      pieGroup.name = "Pie";
    }
    if (cfg.pieStyle.showCenterText && slices.length > 0) {
      const firstSlice = slices[0];
      const firstSeries = cfg.series[firstSlice.seriesIndex];
      const valStr = cfg.pieStyle.centerValue.trim() || `${Math.round(firstSlice.percent)}%`;
      const lblStr = cfg.pieStyle.centerLabel.trim() || ((firstSeries == null ? void 0 : firstSeries.name) || "\u5360\u6BD4");
      const centerFrame = figma.createFrame();
      centerFrame.name = "pieIndex";
      centerFrame.fills = [];
      centerFrame.layoutMode = "VERTICAL";
      centerFrame.primaryAxisSizingMode = "AUTO";
      centerFrame.counterAxisSizingMode = "AUTO";
      centerFrame.primaryAxisAlignItems = "CENTER";
      centerFrame.counterAxisAlignItems = "CENTER";
      centerFrame.itemSpacing = effScale === "1k" ? 4 : 8;
      await tokens.bindField(centerFrame, "itemSpacing", "spacing/gap/xxs");
      const lgFs = tokens.getFallbackFloat("font/size/lg", effScale) || (effScale === "1k" ? 18 : 38);
      const smFs = tokens.getFallbackFloat("font/size/sm", effScale) || (effScale === "1k" ? 14 : 28);
      const valNode = figma.createText();
      valNode.fontName = fonts.bold;
      valNode.characters = valStr;
      valNode.fontSize = lgFs;
      valNode.lineHeight = { unit: "PERCENT", value: 115 };
      valNode.textAlignHorizontal = "CENTER";
      valNode.fills = [await tokens.makeSolidPaint("text/color")];
      await tokens.bindTextStyleProps(valNode, "font/size/lg", "font/weight/bold");
      centerFrame.appendChild(valNode);
      const lblNode = figma.createText();
      lblNode.fontName = fonts.medium;
      lblNode.characters = lblStr;
      lblNode.fontSize = smFs;
      lblNode.lineHeight = { unit: "PERCENT", value: 115 };
      lblNode.textAlignHorizontal = "CENTER";
      lblNode.fills = [await tokens.makeSolidPaint("text/secondary/color")];
      await tokens.bindTextStyleProps(lblNode, "font/size/sm", "font/weight/medium");
      centerFrame.appendChild(lblNode);
      pieHost.appendChild(centerFrame);
      centerFrame.x = Math.round(pieCx - centerFrame.width / 2);
      centerFrame.y = Math.round(pieCy - centerFrame.height / 2);
      if (showLegend) centerFrame.constraints = { horizontal: "CENTER", vertical: "CENTER" };
    }
    if (showLegend && cfg.series.length > 0) {
      const legendType = cfg.pieStyle.legendType || "base";
      const contentMode = cfg.pieStyle.legendContentMode || "percent";
      const itemGap4k = Math.max(0, Math.round((_e = cfg.pieStyle.legendItemGap) != null ? _e : 8));
      const itemGap = Math.round(itemGap4k * s);
      const unit = cfg.pieStyle.legendUnit || "";
      const baseFs = tokens.getFallbackFloat("font/size/base", effScale) || Math.round(32 * s);
      const smFs = tokens.getFallbackFloat("font/size/sm", effScale) || Math.round(28 * s);
      const [
        cardBgPaint,
        barBottomStrokePaint,
        textPrimaryPaint,
        textSecondaryPaint
      ] = await Promise.all([
        tokens.makeSolidPaint("surface/fill/35"),
        tokens.makeSolidPaint("surface/fill/100"),
        tokens.makeSolidPaint("text/color"),
        tokens.makeSolidPaint("text/secondary/color")
      ]);
      const legendGroup = figma.createFrame();
      legendGroup.name = "legendPieGroup";
      legendGroup.fills = [];
      legendGroup.strokes = [];
      legendGroup.clipsContent = false;
      legendGroup.layoutMode = legendType === "bar" ? "HORIZONTAL" : "VERTICAL";
      legendGroup.primaryAxisAlignItems = "MIN";
      legendGroup.counterAxisAlignItems = legendType === "bar" ? "CENTER" : "MIN";
      legendGroup.itemSpacing = itemGap;
      const legGapTok = matchSpacingToken(itemGap4k, "gap");
      if (legGapTok) await tokens.bindField(legendGroup, "itemSpacing", legGapTok);
      root.appendChild(legendGroup);
      legendGroup.layoutSizingHorizontal = "FILL";
      legendGroup.layoutSizingVertical = "FILL";
      const total = cfg.series.reduce((sum, item) => {
        var _a2;
        return sum + Math.max(0, Number((_a2 = item.values[0]) != null ? _a2 : 0));
      }, 0);
      const padV = Math.round(12 * s);
      const padH = Math.round(16 * s);
      const makePieText = async (parent, chars, fs, sizeTok, paint, align) => {
        const t = figma.createText();
        t.fontName = fonts.medium;
        t.characters = chars;
        t.fontSize = fs;
        t.lineHeight = { unit: "PERCENT", value: 100 };
        t.textAlignHorizontal = align;
        t.fills = [paint];
        await tokens.bindTextStyleProps(t, sizeTok, "font/weight/medium");
        parent.appendChild(t);
        return t;
      };
      const estBarTrackH = Math.max(Math.round(40 * s), availH - Math.round(100 * s));
      const barW4k = Math.max(6, Math.min(120, Math.round((_f = cfg.pieStyle.legendBarWidth) != null ? _f : 24)));
      const barPad4k = Math.max(0, Math.min(60, Math.round((_g = cfg.pieStyle.legendBarPadding) != null ? _g : 8)));
      const barFillW = Math.round(barW4k * s);
      const barBgPad = Math.round(barPad4k * s);
      const barBgW = barFillW + barBgPad * 2;
      const barPadTok = matchSpacingToken(barPad4k, "padding");
      const baseLabelNodes = [];
      const baseValNodes = [];
      const basePctNodes = [];
      const highLabelNodes = [];
      const highValNodes = [];
      const highPctNodes = [];
      for (let idx = 0; idx < cfg.series.length; idx++) {
        const sr = cfg.series[idx];
        const rawVal = Math.max(0, Number((_h = sr.values[0]) != null ? _h : 0));
        const pct = total > 0 ? rawVal / total * 100 : 100 / Math.max(1, cfg.series.length);
        const pctStr = `${pct.toFixed(2)}%`;
        const valStr = `${formatTickNumber(rawVal)}${unit}`;
        const labelStr = sr.name || `\u7CFB\u5217 ${idx + 1}`;
        const [solidPaint, tint25Paint] = await Promise.all([
          makeSeriesSolidPaint(sr, idx, tokens),
          makeSeriesTint25Paint(sr, idx, tokens)
        ]);
        const card = figma.createFrame();
        card.name = `legendPieBase - ${labelStr}`;
        card.clipsContent = false;
        if (legendType === "bar") {
          card.fills = [];
          card.layoutMode = "VERTICAL";
          card.primaryAxisAlignItems = "MIN";
          card.counterAxisAlignItems = "MIN";
          card.itemSpacing = Math.round(4 * s);
          await tokens.bindField(card, "itemSpacing", "spacing/gap/xxxxs");
          legendGroup.appendChild(card);
          card.layoutSizingHorizontal = "FILL";
          card.layoutSizingVertical = "FILL";
          const dataBox = figma.createFrame();
          dataBox.name = "data";
          dataBox.layoutMode = "HORIZONTAL";
          dataBox.primaryAxisAlignItems = "CENTER";
          dataBox.counterAxisAlignItems = "CENTER";
          dataBox.paddingTop = Math.round(8 * s);
          dataBox.paddingBottom = Math.round(8 * s);
          dataBox.paddingLeft = 0;
          dataBox.paddingRight = 0;
          await tokens.bindField(dataBox, "paddingTop", "spacing/padding/xxxs");
          await tokens.bindField(dataBox, "paddingBottom", "spacing/padding/xxxs");
          dataBox.fills = [cardBgPaint];
          card.appendChild(dataBox);
          dataBox.layoutSizingHorizontal = "FILL";
          dataBox.layoutSizingVertical = "HUG";
          const barTopStr = contentMode === "percent" ? pctStr : valStr;
          await makePieText(dataBox, barTopStr, baseFs, "font/size/base", textPrimaryPaint, "CENTER");
          const barFrame = figma.createFrame();
          barFrame.name = "bar";
          barFrame.layoutMode = "VERTICAL";
          barFrame.primaryAxisAlignItems = "MAX";
          barFrame.counterAxisAlignItems = "CENTER";
          barFrame.itemSpacing = 0;
          barFrame.fills = [cardBgPaint];
          barFrame.strokes = [barBottomStrokePaint];
          barFrame.strokeAlign = "INSIDE";
          barFrame.strokeTopWeight = 0;
          barFrame.strokeRightWeight = 0;
          barFrame.strokeLeftWeight = 0;
          barFrame.strokeBottomWeight = Math.max(1, Math.round(2 * s));
          card.appendChild(barFrame);
          barFrame.layoutSizingHorizontal = "FILL";
          barFrame.layoutSizingVertical = "FILL";
          const barBg = figma.createFrame();
          barBg.name = "bar - bg";
          barBg.layoutMode = "VERTICAL";
          barBg.primaryAxisAlignItems = "MAX";
          barBg.counterAxisAlignItems = "CENTER";
          barBg.paddingTop = 0;
          barBg.paddingBottom = 0;
          barBg.paddingLeft = barBgPad;
          barBg.paddingRight = barBgPad;
          if (barPadTok) {
            await tokens.bindField(barBg, "paddingLeft", barPadTok);
            await tokens.bindField(barBg, "paddingRight", barPadTok);
          }
          barBg.fills = [cardBgPaint];
          barFrame.appendChild(barBg);
          barBg.layoutSizingHorizontal = "FIXED";
          barBg.resizeWithoutConstraints(barBgW, estBarTrackH);
          barBg.layoutSizingVertical = "FILL";
          const barFillRect = figma.createRectangle();
          barFillRect.name = "Rectangle";
          const barFillH = Math.max(Math.round(8 * s), Math.round(estBarTrackH * (pct / 100)));
          barFillRect.resizeWithoutConstraints(barFillW, barFillH);
          barFillRect.strokes = [];
          barFillRect.fills = [solidPaint];
          barBg.appendChild(barFillRect);
          barFillRect.layoutSizingHorizontal = "FILL";
          const textBox = figma.createFrame();
          textBox.name = "text";
          textBox.layoutMode = "HORIZONTAL";
          textBox.primaryAxisAlignItems = "CENTER";
          textBox.counterAxisAlignItems = "CENTER";
          textBox.paddingTop = Math.round(8 * s);
          textBox.paddingBottom = Math.round(8 * s);
          textBox.paddingLeft = 0;
          textBox.paddingRight = 0;
          await tokens.bindField(textBox, "paddingTop", "spacing/padding/xxxs");
          await tokens.bindField(textBox, "paddingBottom", "spacing/padding/xxxs");
          textBox.fills = [cardBgPaint];
          card.appendChild(textBox);
          textBox.layoutSizingHorizontal = "FILL";
          textBox.layoutSizingVertical = "HUG";
          await makePieText(textBox, labelStr, smFs, "font/size/sm", textSecondaryPaint, "CENTER");
        } else if (legendType === "high") {
          card.fills = [cardBgPaint];
          card.layoutMode = "HORIZONTAL";
          card.primaryAxisAlignItems = "MIN";
          card.counterAxisAlignItems = "CENTER";
          card.itemSpacing = Math.round(16 * s);
          card.paddingTop = padV;
          card.paddingBottom = padV;
          card.paddingLeft = padH;
          card.paddingRight = padH;
          await tokens.bindField(card, "itemSpacing", "spacing/gap/xs");
          await tokens.bindField(card, "paddingTop", "spacing/padding/xxs");
          await tokens.bindField(card, "paddingBottom", "spacing/padding/xxs");
          await tokens.bindField(card, "paddingLeft", "spacing/padding/xs");
          await tokens.bindField(card, "paddingRight", "spacing/padding/xs");
          legendGroup.appendChild(card);
          card.layoutSizingHorizontal = "FILL";
          card.layoutSizingVertical = "FILL";
          const dotW = Math.round(24 * s);
          const dotInitH = Math.round(66 * s);
          const dotFrame = figma.createFrame();
          dotFrame.name = "dot";
          dotFrame.layoutMode = "NONE";
          dotFrame.fills = [];
          dotFrame.clipsContent = true;
          dotFrame.resizeWithoutConstraints(dotW, dotInitH);
          const dotBg = figma.createRectangle();
          dotBg.name = "Rectangle bg";
          dotBg.resizeWithoutConstraints(dotW, dotInitH);
          dotBg.x = 0;
          dotBg.y = 0;
          dotBg.strokes = [];
          dotBg.fills = [tint25Paint];
          dotBg.constraints = { horizontal: "STRETCH", vertical: "STRETCH" };
          dotFrame.appendChild(dotBg);
          const dotBar = figma.createRectangle();
          dotBar.name = "Rectangle";
          dotBar.resizeWithoutConstraints(Math.max(2, Math.round(6 * s)), dotInitH);
          dotBar.x = 0;
          dotBar.y = 0;
          dotBar.strokes = [];
          dotBar.fills = [solidPaint];
          dotBar.constraints = { horizontal: "MIN", vertical: "STRETCH" };
          dotFrame.appendChild(dotBar);
          card.appendChild(dotFrame);
          dotFrame.layoutSizingHorizontal = "FIXED";
          dotFrame.layoutSizingVertical = "FILL";
          const wrapper = figma.createFrame();
          wrapper.name = "wrapper";
          wrapper.fills = [];
          wrapper.layoutMode = "VERTICAL";
          wrapper.primaryAxisAlignItems = "SPACE_BETWEEN";
          wrapper.counterAxisAlignItems = "MIN";
          card.appendChild(wrapper);
          wrapper.layoutSizingHorizontal = "FILL";
          wrapper.layoutSizingVertical = "FILL";
          if (contentMode === "value-percent") {
            const lbl = await makePieText(wrapper, labelStr, smFs, "font/size/sm", textSecondaryPaint, "LEFT");
            lbl.name = "label";
            highLabelNodes.push(lbl);
            const valRow = figma.createFrame();
            valRow.name = "values";
            valRow.fills = [];
            valRow.layoutMode = "HORIZONTAL";
            valRow.primaryAxisAlignItems = "MIN";
            valRow.counterAxisAlignItems = "CENTER";
            valRow.itemSpacing = Math.round(12 * s);
            await tokens.bindField(valRow, "itemSpacing", "spacing/gap/xxs");
            wrapper.appendChild(valRow);
            valRow.layoutSizingHorizontal = "FILL";
            valRow.layoutSizingVertical = "HUG";
            const vTxt = await makePieText(valRow, valStr, smFs, "font/size/sm", textPrimaryPaint, "LEFT");
            vTxt.name = "value";
            highValNodes.push(vTxt);
            const pTxt = await makePieText(valRow, pctStr, smFs, "font/size/sm", textPrimaryPaint, "LEFT");
            pTxt.name = "percentage";
            highPctNodes.push(pTxt);
          } else if (contentMode === "value") {
            const vTxt = await makePieText(wrapper, valStr, smFs, "font/size/sm", textPrimaryPaint, "LEFT");
            vTxt.name = "value";
            highValNodes.push(vTxt);
            const lbl = await makePieText(wrapper, labelStr, smFs, "font/size/sm", textSecondaryPaint, "LEFT");
            lbl.name = "label";
            highLabelNodes.push(lbl);
          } else {
            const pTxt = await makePieText(wrapper, pctStr, smFs, "font/size/sm", textPrimaryPaint, "LEFT");
            pTxt.name = "percentage";
            highPctNodes.push(pTxt);
            const lbl = await makePieText(wrapper, labelStr, smFs, "font/size/sm", textSecondaryPaint, "LEFT");
            lbl.name = "label";
            highLabelNodes.push(lbl);
          }
        } else {
          card.fills = [cardBgPaint];
          card.layoutMode = "HORIZONTAL";
          card.primaryAxisAlignItems = "SPACE_BETWEEN";
          card.counterAxisAlignItems = "CENTER";
          card.paddingTop = 0;
          card.paddingBottom = 0;
          card.paddingLeft = padH;
          card.paddingRight = padH;
          await tokens.bindField(card, "paddingLeft", "spacing/padding/xs");
          await tokens.bindField(card, "paddingRight", "spacing/padding/xs");
          legendGroup.appendChild(card);
          card.layoutSizingHorizontal = "FILL";
          card.layoutSizingVertical = "FILL";
          const labelGroup = figma.createFrame();
          labelGroup.name = "labelGroup";
          labelGroup.fills = [];
          labelGroup.layoutMode = "HORIZONTAL";
          labelGroup.primaryAxisAlignItems = "MIN";
          labelGroup.counterAxisAlignItems = "CENTER";
          labelGroup.itemSpacing = Math.round(8 * s);
          await tokens.bindField(labelGroup, "itemSpacing", "spacing/gap/xxxs");
          card.appendChild(labelGroup);
          labelGroup.layoutSizingHorizontal = "HUG";
          labelGroup.layoutSizingVertical = "HUG";
          if (cfg.pieStyle.legendDotStyle === "solid") {
            const solidSize = Math.round(16 * s);
            const solidDot = figma.createRectangle();
            solidDot.name = "dot";
            solidDot.resizeWithoutConstraints(solidSize, solidSize);
            solidDot.strokes = [];
            solidDot.fills = [solidPaint];
            labelGroup.appendChild(solidDot);
            solidDot.layoutSizingHorizontal = "FIXED";
            solidDot.layoutSizingVertical = "FIXED";
          } else {
            const dotSize = Math.round(24 * s);
            const innerDot = Math.round(14 * s);
            const dotFrame = figma.createFrame();
            dotFrame.name = "dot";
            dotFrame.layoutMode = "NONE";
            dotFrame.fills = [];
            dotFrame.resizeWithoutConstraints(dotSize, dotSize);
            const dotBg = figma.createRectangle();
            dotBg.name = "Rectangle bg";
            dotBg.resizeWithoutConstraints(dotSize, dotSize);
            dotBg.x = 0;
            dotBg.y = 0;
            dotBg.strokes = [];
            dotBg.fills = [tint25Paint];
            dotFrame.appendChild(dotBg);
            const dotCore = figma.createRectangle();
            dotCore.name = "Rectangle";
            dotCore.resizeWithoutConstraints(innerDot, innerDot);
            dotCore.x = Math.round((dotSize - innerDot) / 2);
            dotCore.y = Math.round((dotSize - innerDot) / 2);
            dotCore.strokes = [];
            dotCore.fills = [solidPaint];
            dotFrame.appendChild(dotCore);
            labelGroup.appendChild(dotFrame);
            dotFrame.layoutSizingHorizontal = "FIXED";
            dotFrame.layoutSizingVertical = "FIXED";
          }
          const lbl = await makePieText(labelGroup, labelStr, smFs, "font/size/sm", textSecondaryPaint, "LEFT");
          lbl.name = "label";
          baseLabelNodes.push(lbl);
          if (contentMode === "value") {
            const vTxt = await makePieText(card, valStr, smFs, "font/size/sm", textPrimaryPaint, "RIGHT");
            vTxt.name = "value";
            baseValNodes.push(vTxt);
          } else if (contentMode === "value-percent") {
            const vTxt = await makePieText(card, valStr, smFs, "font/size/sm", textPrimaryPaint, "CENTER");
            vTxt.name = "value";
            baseValNodes.push(vTxt);
            const pTxt = await makePieText(card, pctStr, smFs, "font/size/sm", textPrimaryPaint, "RIGHT");
            pTxt.name = "percentage";
            basePctNodes.push(pTxt);
          } else {
            const pTxt = await makePieText(card, pctStr, smFs, "font/size/sm", textPrimaryPaint, "RIGHT");
            pTxt.name = "percentage";
            basePctNodes.push(pTxt);
          }
        }
      }
      const lockColumnWidth = (nodes) => {
        if (nodes.length === 0) return;
        const maxW = Math.max(8, Math.ceil(Math.max(...nodes.map((n) => n.width))));
        for (const n of nodes) {
          n.textAutoResize = "HEIGHT";
          n.resizeWithoutConstraints(maxW, n.height);
          n.layoutSizingHorizontal = "FIXED";
        }
      };
      lockColumnWidth(baseLabelNodes);
      lockColumnWidth(baseValNodes);
      lockColumnWidth(basePctNodes);
      lockColumnWidth(highLabelNodes);
      lockColumnWidth(highValNodes);
      lockColumnWidth(highPctNodes);
    }
  }
  async function renderProgressChart(root, cfg, tokens, fonts, effScale) {
    var _a;
    const pad = cfg.showCardBg ? effScale === "1k" ? 16 : 32 : 0;
    const availW = Math.max(120, cfg.width - pad * 2);
    const availH = Math.max(60, cfg.height - pad * 2);
    const ps = cfg.progressStyle;
    const isHoriz = ps.layout === "horizontal";
    const showRank = ps.showRank !== false;
    const showCursor = ps.showTipCursor !== false;
    const cursorStyle = ps.cursorStyle === "circle" ? "circle" : "rect";
    const valueMode = ps.valueMode === "raw" ? "raw" : "percent";
    const barH = Math.max(2, Math.min(40, Number.isFinite(ps.barHeight) ? ps.barHeight : effScale === "1k" ? 6 : 12));
    const rowGap = Math.max(0, Number.isFinite(ps.rowGap) ? ps.rowGap : effScale === "1k" ? 8 : 16);
    const unit = (_a = ps.valueUnit) != null ? _a : "";
    const items = cfg.series.map((s, idx) => {
      var _a2;
      return {
        name: s.name || `\u9879\u76EE ${idx + 1}`,
        val: Math.max(0, Number((_a2 = s.values[0]) != null ? _a2 : 0))
      };
    });
    const maxVal = ps.maxMode === "auto" ? Math.max(1, ...items.map((it) => it.val)) : 100;
    const formatProgressVal = (val) => valueMode === "percent" ? `${(val / maxVal * 100).toFixed(2)}%` : `${formatTickNumber(val)}${unit}`;
    const baseFs = tokens.getFallbackFloat("font/size/base", effScale) || (effScale === "1k" ? 16 : 32);
    const smFs = tokens.getFallbackFloat("font/size/sm", effScale) || (effScale === "1k" ? 14 : 28);
    const rankBorderW = tokens.getFallbackFloat("chart/progress/border/width", effScale) || (effScale === "1k" ? 2 : 4);
    const lineWeightVal = tokens.getFallbackFloat("chart/line/width", effScale) || (effScale === "1k" ? 2 : 3);
    const noPadY = effScale === "1k" ? 4 : 8;
    const noPadX = effScale === "1k" ? 6 : 12;
    const wrapperGap = effScale === "1k" ? 6 : 12;
    const rowInnerGap = effScale === "1k" ? 2 : 4;
    const titlePadY = effScale === "1k" ? 6 : 12;
    const [
      trackPaint,
      barFillPaint,
      textPrimaryPaint,
      yellow25Paint,
      yellow100Paint,
      green25Paint,
      green100Paint,
      blueDeep25Paint,
      blue100Paint,
      whitePaint
    ] = await Promise.all([
      tokens.makeSolidPaint("surface/fill/75"),
      tokens.makeHorizontalGradientPaint("data/blue/100", "data/blue-deep/25"),
      tokens.makeSolidPaint("text/color"),
      tokens.makeSolidPaint("data/yellow/25"),
      tokens.makeSolidPaint("data/yellow/100"),
      tokens.makeSolidPaint("data/green/25"),
      tokens.makeSolidPaint("data/green/100"),
      tokens.makeSolidPaint("data/blue-deep/25"),
      tokens.makeSolidPaint("data/blue/100"),
      tokens.makeSolidPaint("data/white")
    ]);
    const rankFills = [yellow25Paint, green25Paint, blueDeep25Paint];
    const rankStrokes = [yellow100Paint, green100Paint, blue100Paint];
    const glowBlur = effScale === "1k" ? 6 : 12;
    const cursorRectGlow = {
      type: "DROP_SHADOW",
      color: { r: 0, g: 0.6667, b: 1, a: 1 },
      offset: { x: 0, y: 0 },
      radius: glowBlur,
      spread: 0,
      visible: true,
      blendMode: "NORMAL"
    };
    const decoBgRgb = tokens.getFallbackColor("surface/decoration/background");
    const cursorCircleGlow = {
      type: "DROP_SHADOW",
      color: { r: decoBgRgb.r, g: decoBgRgb.g, b: decoBgRgb.b, a: 1 },
      offset: { x: 0, y: 0 },
      radius: glowBlur,
      spread: 0,
      visible: true,
      blendMode: "NORMAL"
    };
    const createRankBadge = async (rankNum) => {
      const tier = rankNum === 1 ? 0 : rankNum === 2 ? 1 : 2;
      const badge = figma.createFrame();
      badge.name = "No.";
      badge.layoutMode = "HORIZONTAL";
      badge.primaryAxisSizingMode = "AUTO";
      badge.counterAxisSizingMode = "AUTO";
      badge.primaryAxisAlignItems = "CENTER";
      badge.counterAxisAlignItems = "CENTER";
      badge.paddingTop = noPadY;
      badge.paddingBottom = noPadY;
      badge.paddingLeft = noPadX;
      badge.paddingRight = noPadX;
      badge.fills = [rankFills[tier]];
      badge.strokes = [rankStrokes[tier]];
      badge.strokeWeight = rankBorderW;
      badge.strokeAlign = "INSIDE";
      await tokens.bindField(badge, "paddingLeft", "spacing/gap/xxs");
      await tokens.bindField(badge, "paddingRight", "spacing/gap/xxs");
      await tokens.bindField(badge, "paddingTop", "spacing/gap/xxxs");
      await tokens.bindField(badge, "paddingBottom", "spacing/gap/xxxs");
      await tokens.bindField(badge, "strokeWeight", "chart/progress/border/width");
      const rTxt = figma.createText();
      rTxt.name = `No.${rankNum}`;
      rTxt.fontName = fonts.bold;
      rTxt.characters = `No.${rankNum}`;
      rTxt.fontSize = smFs;
      rTxt.lineHeight = { unit: "PERCENT", value: 115 };
      rTxt.fills = [textPrimaryPaint];
      await tokens.bindTextStyleProps(rTxt, "font/size/sm", "font/weight/bold");
      badge.appendChild(rTxt);
      return badge;
    };
    const createBarTrack = async (parent, trackW, ratio) => {
      const safeW = Math.max(24, trackW);
      const barCont = figma.createFrame();
      barCont.name = "Bar Container";
      barCont.layoutMode = "NONE";
      barCont.fills = [];
      barCont.clipsContent = false;
      barCont.resizeWithoutConstraints(safeW, barH);
      parent.appendChild(barCont);
      const track = figma.createRectangle();
      track.name = "setting";
      track.resizeWithoutConstraints(safeW, barH);
      track.x = 0;
      track.y = 0;
      track.fills = [trackPaint];
      track.strokes = [];
      barCont.appendChild(track);
      const clampedRatio = Math.max(0, Math.min(1, ratio));
      const fillW = clampedRatio > 0 ? Math.max(effScale === "1k" ? 2 : 4, Math.round(safeW * clampedRatio)) : 0;
      if (fillW > 0) {
        const bar = figma.createRectangle();
        bar.name = "bar";
        bar.resizeWithoutConstraints(fillW, barH);
        bar.x = 0;
        bar.y = 0;
        bar.fills = [barFillPaint];
        bar.strokes = [];
        barCont.appendChild(bar);
        if (showCursor) {
          const cx = Math.max(0, Math.min(safeW, fillW));
          const cy = barH / 2;
          if (cursorStyle === "circle") {
            const ringD = effScale === "1k" ? 20 : 38;
            const innerD = effScale === "1k" ? 8 : 16;
            const ring = figma.createEllipse();
            ring.name = "Ellipse 2131";
            ring.resizeWithoutConstraints(ringD, ringD);
            ring.x = Math.round(cx - ringD / 2);
            ring.y = Math.round(cy - ringD / 2);
            ring.fills = [];
            ring.strokes = [blue100Paint];
            ring.opacity = 0.3;
            ring.strokeWeight = lineWeightVal;
            barCont.appendChild(ring);
            await tokens.bindField(ring, "strokeWeight", "chart/line/width");
            ring.strokeAlign = "INSIDE";
            const inner = figma.createEllipse();
            inner.name = "Ellipse 2130";
            inner.resizeWithoutConstraints(innerD, innerD);
            inner.x = Math.round(cx - innerD / 2);
            inner.y = Math.round(cy - innerD / 2);
            inner.fills = [blue100Paint];
            inner.strokes = [];
            inner.effects = [cursorCircleGlow];
            barCont.appendChild(inner);
          } else {
            const curW = effScale === "1k" ? 3 : 6;
            const curH = Math.round(Math.max(barH + (effScale === "1k" ? 6 : 14), effScale === "1k" ? 13 : 26));
            const cur = figma.createRectangle();
            cur.name = "dot/R";
            cur.resizeWithoutConstraints(curW, curH);
            cur.x = Math.round(Math.max(0, Math.min(safeW - curW, cx - curW / 2)));
            cur.y = Math.round(cy - curH / 2);
            cur.fills = [whitePaint];
            cur.strokes = [];
            cur.effects = [cursorRectGlow];
            barCont.appendChild(cur);
          }
        }
      }
      return barCont;
    };
    const listFrame = figma.createFrame();
    listFrame.name = "Progress List";
    listFrame.fills = [];
    listFrame.clipsContent = false;
    listFrame.layoutMode = "VERTICAL";
    listFrame.primaryAxisSizingMode = "AUTO";
    listFrame.counterAxisSizingMode = "FIXED";
    listFrame.resizeWithoutConstraints(availW, 10);
    listFrame.itemSpacing = rowGap;
    root.appendChild(listFrame);
    if (isHoriz) {
      const horizGap = effScale === "1k" ? 6 : 12;
      const rowRefs = [];
      let maxBadgeW = 0;
      let maxTitleW = 0;
      let maxValW = 0;
      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        const row = figma.createFrame();
        row.name = `Item ${i + 1} - ${it.name}`;
        row.fills = [];
        row.clipsContent = false;
        row.layoutMode = "HORIZONTAL";
        row.primaryAxisSizingMode = "FIXED";
        row.counterAxisSizingMode = "AUTO";
        row.counterAxisAlignItems = "CENTER";
        row.resizeWithoutConstraints(availW, 10);
        row.itemSpacing = wrapperGap;
        listFrame.appendChild(row);
        let badgeCell = null;
        if (showRank) {
          badgeCell = figma.createFrame();
          badgeCell.name = "Badge Col";
          badgeCell.fills = [];
          badgeCell.layoutMode = "HORIZONTAL";
          badgeCell.primaryAxisSizingMode = "AUTO";
          badgeCell.counterAxisSizingMode = "AUTO";
          badgeCell.primaryAxisAlignItems = "MIN";
          badgeCell.counterAxisAlignItems = "CENTER";
          row.appendChild(badgeCell);
          badgeCell.appendChild(await createRankBadge(i + 1));
          maxBadgeW = Math.max(maxBadgeW, badgeCell.width);
        }
        const titleCell = figma.createFrame();
        titleCell.name = "Title Col";
        titleCell.fills = [];
        titleCell.layoutMode = "HORIZONTAL";
        titleCell.primaryAxisSizingMode = "AUTO";
        titleCell.counterAxisSizingMode = "AUTO";
        titleCell.primaryAxisAlignItems = "MIN";
        titleCell.counterAxisAlignItems = "CENTER";
        row.appendChild(titleCell);
        const tNode = await createAxisLabel(
          titleCell,
          it.name,
          fonts.medium,
          baseFs,
          textPrimaryPaint,
          tokens,
          "font/size/base",
          "font/weight/medium"
        );
        tNode.name = "Title";
        tNode.textAlignHorizontal = "LEFT";
        maxTitleW = Math.max(maxTitleW, titleCell.width);
        const valCell = figma.createFrame();
        valCell.name = "Value Col";
        valCell.fills = [];
        valCell.layoutMode = "HORIZONTAL";
        valCell.primaryAxisSizingMode = "AUTO";
        valCell.counterAxisSizingMode = "AUTO";
        valCell.primaryAxisAlignItems = "MIN";
        valCell.counterAxisAlignItems = "CENTER";
        row.appendChild(valCell);
        const vNode = await createAxisLabel(
          valCell,
          formatProgressVal(it.val),
          fonts.medium,
          baseFs,
          textPrimaryPaint,
          tokens,
          "font/size/base",
          "font/weight/medium"
        );
        vNode.name = "percentage";
        vNode.textAlignHorizontal = "LEFT";
        maxValW = Math.max(maxValW, valCell.width);
        rowRefs.push({ row, badgeCell, titleCell, valCell, ratio: it.val / maxVal });
      }
      const badgeColW = showRank ? Math.ceil(maxBadgeW) : 0;
      const gapTotal = (showRank ? wrapperGap * 3 : wrapperGap * 2) + (horizGap - wrapperGap);
      const maxLeftBudget = Math.round(availW * 0.65);
      let titleColW = Math.ceil(maxTitleW);
      let valColW = Math.ceil(maxValW);
      if (badgeColW + titleColW + valColW + gapTotal > maxLeftBudget) {
        valColW = Math.min(valColW, Math.max(24, maxLeftBudget - badgeColW - gapTotal - 40));
        titleColW = Math.max(24, maxLeftBudget - badgeColW - valColW - gapTotal);
      }
      const trackW = Math.max(40, availW - badgeColW - titleColW - valColW - (showRank ? wrapperGap * 3 : wrapperGap * 2));
      for (const ref of rowRefs) {
        if (ref.badgeCell) {
          ref.badgeCell.primaryAxisSizingMode = "FIXED";
          ref.badgeCell.resizeWithoutConstraints(badgeColW, ref.badgeCell.height);
        }
        ref.titleCell.primaryAxisSizingMode = "FIXED";
        ref.titleCell.resizeWithoutConstraints(titleColW, ref.titleCell.height);
        ref.valCell.primaryAxisSizingMode = "FIXED";
        ref.valCell.resizeWithoutConstraints(valColW, ref.valCell.height);
        await createBarTrack(ref.row, trackW, ref.ratio);
      }
    } else {
      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        const itemFrame = figma.createFrame();
        itemFrame.name = `Item ${i + 1} - ${it.name}`;
        itemFrame.fills = [];
        itemFrame.clipsContent = false;
        itemFrame.layoutMode = "VERTICAL";
        itemFrame.primaryAxisSizingMode = "AUTO";
        itemFrame.counterAxisSizingMode = "FIXED";
        itemFrame.resizeWithoutConstraints(availW, 10);
        itemFrame.itemSpacing = rowInnerGap;
        await tokens.bindField(itemFrame, "itemSpacing", "spacing/padding/xxxxs");
        listFrame.appendChild(itemFrame);
        const header = figma.createFrame();
        header.name = "header";
        header.fills = [];
        header.layoutMode = "HORIZONTAL";
        header.primaryAxisSizingMode = "FIXED";
        header.counterAxisSizingMode = "AUTO";
        header.primaryAxisAlignItems = "SPACE_BETWEEN";
        header.counterAxisAlignItems = "CENTER";
        header.resizeWithoutConstraints(availW, 10);
        itemFrame.appendChild(header);
        const wrapper = figma.createFrame();
        wrapper.name = "wrapper";
        wrapper.fills = [];
        wrapper.layoutMode = "HORIZONTAL";
        wrapper.primaryAxisSizingMode = "AUTO";
        wrapper.counterAxisSizingMode = "AUTO";
        wrapper.counterAxisAlignItems = "CENTER";
        wrapper.itemSpacing = wrapperGap;
        await tokens.bindField(wrapper, "itemSpacing", "spacing/padding/xxs");
        header.appendChild(wrapper);
        if (showRank) {
          wrapper.appendChild(await createRankBadge(i + 1));
        }
        const titleWrap = figma.createFrame();
        titleWrap.name = "Title Container";
        titleWrap.fills = [];
        titleWrap.layoutMode = "HORIZONTAL";
        titleWrap.primaryAxisSizingMode = "AUTO";
        titleWrap.counterAxisSizingMode = "AUTO";
        titleWrap.paddingTop = titlePadY;
        titleWrap.paddingBottom = titlePadY;
        titleWrap.counterAxisAlignItems = "CENTER";
        await tokens.bindField(titleWrap, "paddingTop", "spacing/gap/xxs");
        await tokens.bindField(titleWrap, "paddingBottom", "spacing/gap/xxs");
        wrapper.appendChild(titleWrap);
        const tNode = await createAxisLabel(
          titleWrap,
          it.name,
          fonts.medium,
          baseFs,
          textPrimaryPaint,
          tokens,
          "font/size/base",
          "font/weight/medium"
        );
        tNode.name = "Title";
        const pctWrap = figma.createFrame();
        pctWrap.name = "Percentage Container";
        pctWrap.fills = [];
        pctWrap.layoutMode = "HORIZONTAL";
        pctWrap.primaryAxisSizingMode = "AUTO";
        pctWrap.counterAxisSizingMode = "AUTO";
        pctWrap.primaryAxisAlignItems = "MAX";
        pctWrap.counterAxisAlignItems = "CENTER";
        pctWrap.paddingTop = titlePadY;
        pctWrap.paddingBottom = titlePadY;
        await tokens.bindField(pctWrap, "paddingTop", "spacing/padding/xxs");
        await tokens.bindField(pctWrap, "paddingBottom", "spacing/padding/xxs");
        header.appendChild(pctWrap);
        const vNode = await createAxisLabel(
          pctWrap,
          formatProgressVal(it.val),
          fonts.medium,
          baseFs,
          textPrimaryPaint,
          tokens,
          "font/size/base",
          "font/weight/medium"
        );
        vNode.name = "percentage";
        vNode.textAlignHorizontal = "RIGHT";
        await createBarTrack(itemFrame, availW, it.val / maxVal);
      }
    }
    listFrame.x = Math.round(pad);
    listFrame.y = Math.round(listFrame.height < availH ? pad + (availH - listFrame.height) / 2 : pad);
  }
  function resolveAlarmLevelAndLabel(rawVal) {
    const trimmed = (rawVal || "").trim();
    const lower = trimmed.toLowerCase();
    if (lower === "error" || trimmed.includes("\u975E\u5E38") || trimmed.includes("\u4E25\u91CD") || trimmed.includes("\u9AD8\u5371")) {
      return { level: "error", label: lower === "error" || !trimmed ? "\u975E\u5E38\u7D27\u6025" : trimmed };
    }
    if (lower === "warning" || trimmed.includes("\u4E2D\u7B49") || trimmed.includes("\u8B66\u544A") || trimmed.includes("\u4E00\u822C\u544A\u8B66")) {
      return { level: "warning", label: lower === "warning" || !trimmed ? "\u4E2D\u7B49\u7D27\u6025" : trimmed };
    }
    if (lower === "info" || !trimmed) {
      return { level: "info", label: "\u4E00\u822C\u7D27\u6025" };
    }
    return { level: "info", label: trimmed };
  }
  function splitDualCell(rawVal) {
    const text = (rawVal || "").trim();
    if (!text) return ["--", "--"];
    if (text.includes("|")) {
      const parts = text.split("|");
      return [parts[0].trim() || "--", parts.slice(1).join("|").trim() || "--"];
    }
    if (text.includes("/")) {
      const parts = text.split("/");
      return [parts[0].trim() || "--", parts.slice(1).join("/").trim() || "--"];
    }
    const spaceParts = text.split(/\s+/);
    if (spaceParts.length >= 2) {
      return [spaceParts[0], spaceParts.slice(1).join(" ")];
    }
    return [text, "--"];
  }
  function splitDateCell(rawVal) {
    const text = (rawVal || "").trim();
    if (!text) return ["00:00:00", "2024-01-01"];
    const parts = text.includes("\n") ? text.split(/\r?\n/).map((s) => s.trim()).filter(Boolean) : text.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) {
      if (/^\d{4}[-/.]\d{1,2}[-/.]\d{1,2}$/.test(parts[0]) && /^\d{1,2}:\d{2}/.test(parts[1])) {
        return [parts[1], parts[0]];
      }
      return [parts[0], parts.slice(1).join(" ")];
    }
    return [parts[0], ""];
  }
  async function renderTableChart(root, cfg, tokens, fonts, effScale) {
    var _a, _b;
    const s = effScale === "1k" ? 0.5 : 1;
    const pad = cfg.showCardBg ? Math.round(32 * s) : 0;
    const availW = Math.max(120, cfg.width - pad * 2);
    const availH = Math.max(60, cfg.height - pad * 2);
    const ts = cfg.tableStyle;
    const cols = ts.columns.length > 0 ? ts.columns : [{ id: "c1", title: "\u540D\u79F0", type: "single", widthMode: "fixed", width: 168 }];
    const headH = Math.max(20, Math.round((ts.headerHeight || 72) * s));
    const contH = Math.max(20, Math.round((ts.rowHeight || 88) * s));
    const colGap = ts.columnGap ? Math.round(8 * s) : 0;
    const rowGap = Math.max(0, Math.round(ts.rowGap * s));
    const padCellV = Math.round(20 * s);
    const padCellH = Math.round(16 * s);
    const padDateV = Math.round(12 * s);
    const padAlarm = Math.round(16 * s);
    const tagPadV = Math.round(8 * s);
    const tagPadH = Math.round(12 * s);
    const dualGap = Math.round(8 * s);
    const dateGap = Math.round(4 * s);
    const divW = Math.max(1, Math.round(2 * s));
    const divH = Math.round(30 * s);
    const divR = Math.max(1, Math.round(2 * s));
    const tagStrokeW = Math.max(1, Math.round(4 * s));
    const baseFs = tokens.getFallbackFloat("font/size/base", effScale) || Math.round(32 * s);
    const smFs = tokens.getFallbackFloat("font/size/sm", effScale) || Math.round(28 * s);
    const xsFs = tokens.getFallbackFloat("font/size/xs", effScale) || Math.round(24 * s);
    const [
      headFillPaint,
      rowFillPaint,
      dividerPaint,
      textPrimaryPaint,
      textSecondaryPaint,
      infoBgPaint,
      infoBorderPaint,
      infoTextPaint,
      warnBgPaint,
      warnBorderPaint,
      warnTextPaint,
      errBgPaint,
      errBorderPaint,
      errTextPaint
    ] = await Promise.all([
      tokens.makeSolidPaint("surface/fill/50"),
      tokens.makeSolidPaint("surface/fill/35"),
      tokens.makeSolidPaint("surface/divider/color"),
      tokens.makeSolidPaint("text/color"),
      tokens.makeSolidPaint("text/secondary/color"),
      tokens.makeSolidPaint("status/info/background"),
      tokens.makeSolidPaint("status/info/border/color"),
      tokens.makeSolidPaint("status/info/color"),
      tokens.makeSolidPaint("status/warning/background"),
      tokens.makeSolidPaint("status/warning/border/color"),
      tokens.makeSolidPaint("status/warning/color"),
      tokens.makeSolidPaint("status/error/background"),
      tokens.makeSolidPaint("status/error/border/color"),
      tokens.makeSolidPaint("status/error/color")
    ]);
    const alarmPaints = {
      info: { bg: infoBgPaint, border: infoBorderPaint, text: infoTextPaint },
      warning: { bg: warnBgPaint, border: warnBorderPaint, text: warnTextPaint },
      error: { bg: errBgPaint, border: errBorderPaint, text: errTextPaint }
    };
    const tableFrame = figma.createFrame();
    tableFrame.name = "Table";
    tableFrame.fills = [];
    tableFrame.clipsContent = false;
    tableFrame.layoutMode = "VERTICAL";
    tableFrame.primaryAxisSizingMode = "AUTO";
    tableFrame.counterAxisSizingMode = "FIXED";
    tableFrame.itemSpacing = rowGap;
    tableFrame.resizeWithoutConstraints(availW, 10);
    root.appendChild(tableFrame);
    const hugCellsByCol = /* @__PURE__ */ new Map();
    const hugMaxWByCol = /* @__PURE__ */ new Map();
    const applyCellSizing = (cell, colIdx, rowH) => {
      const col = cols[colIdx];
      if (col.widthMode === "fixed") {
        cell.layoutSizingHorizontal = "FIXED";
        const targetW = Math.max(40, Math.round(col.width * s));
        cell.resizeWithoutConstraints(targetW, rowH);
        cell.layoutSizingVertical = "FILL";
      } else if (col.widthMode === "hug") {
        cell.layoutSizingHorizontal = "HUG";
        cell.layoutSizingVertical = "FILL";
      } else {
        cell.layoutSizingHorizontal = "FILL";
        cell.layoutSizingVertical = "FILL";
      }
    };
    const trackHugCell = (cell, colIdx) => {
      var _a2;
      if (((_a2 = cols[colIdx]) == null ? void 0 : _a2.widthMode) !== "hug") return;
      const list = hugCellsByCol.get(colIdx) || [];
      list.push(cell);
      hugCellsByCol.set(colIdx, list);
      const prev = hugMaxWByCol.get(colIdx) || 0;
      hugMaxWByCol.set(colIdx, Math.max(prev, Math.ceil(cell.width)));
    };
    const makeTextNode = async (parent, chars, font, fs, paint, sizeTok, weightTok) => {
      const t = figma.createText();
      t.fontName = font;
      t.characters = chars;
      t.fontSize = fs;
      t.lineHeight = { unit: "PERCENT", value: 100 };
      t.textAlignHorizontal = "CENTER";
      t.fills = [paint];
      await tokens.bindTextStyleProps(t, sizeTok, weightTok);
      parent.appendChild(t);
      return t;
    };
    if (ts.showHeader) {
      const headRow = figma.createFrame();
      headRow.name = "row (head)";
      headRow.fills = [];
      headRow.clipsContent = false;
      headRow.layoutMode = "HORIZONTAL";
      headRow.primaryAxisSizingMode = "FIXED";
      headRow.counterAxisSizingMode = "FIXED";
      headRow.primaryAxisAlignItems = "MIN";
      headRow.counterAxisAlignItems = "CENTER";
      headRow.itemSpacing = colGap;
      headRow.resizeWithoutConstraints(availW, headH);
      tableFrame.appendChild(headRow);
      headRow.layoutSizingHorizontal = "FILL";
      for (let ci = 0; ci < cols.length; ci++) {
        const col = cols[ci];
        const cell = figma.createFrame();
        cell.name = `listHeadBase - ${col.title}`;
        cell.layoutMode = "HORIZONTAL";
        cell.primaryAxisAlignItems = "CENTER";
        cell.counterAxisAlignItems = "CENTER";
        cell.itemSpacing = Math.round(4 * s);
        cell.paddingTop = padCellV;
        cell.paddingBottom = padCellV;
        cell.paddingLeft = padCellH;
        cell.paddingRight = padCellH;
        cell.fills = [headFillPaint];
        cell.clipsContent = true;
        headRow.appendChild(cell);
        applyCellSizing(cell, ci, headH);
        const t = await makeTextNode(
          cell,
          col.title || `\u5217 ${ci + 1}`,
          fonts.medium,
          baseFs,
          textSecondaryPaint,
          "font/size/base",
          "font/weight/medium"
        );
        t.name = "Row Data";
        trackHugCell(cell, ci);
      }
    }
    const rows = ts.rows.length > 0 ? ts.rows : [cols.map(() => "--")];
    for (let ri = 0; ri < rows.length; ri++) {
      const rowData = rows[ri];
      const hasBg = ts.zebraMode === "all" || ts.zebraMode === "odd" && ri % 2 === 0 || ts.zebraMode === "even" && ri % 2 === 1;
      const contRow = figma.createFrame();
      contRow.name = `row ${ri + 1}`;
      contRow.fills = [];
      contRow.clipsContent = false;
      contRow.layoutMode = "HORIZONTAL";
      contRow.primaryAxisSizingMode = "FIXED";
      contRow.counterAxisSizingMode = "FIXED";
      contRow.primaryAxisAlignItems = "MIN";
      contRow.counterAxisAlignItems = "CENTER";
      contRow.itemSpacing = colGap;
      contRow.resizeWithoutConstraints(availW, contH);
      tableFrame.appendChild(contRow);
      contRow.layoutSizingHorizontal = "FILL";
      for (let ci = 0; ci < cols.length; ci++) {
        const col = cols[ci];
        const rawVal = (_a = rowData[ci]) != null ? _a : "";
        const cell = figma.createFrame();
        cell.name = `listDataBase - ${col.type}`;
        cell.primaryAxisAlignItems = "CENTER";
        cell.counterAxisAlignItems = "CENTER";
        cell.fills = hasBg ? [rowFillPaint] : [];
        cell.clipsContent = true;
        if (col.type === "date") {
          cell.layoutMode = "VERTICAL";
          cell.itemSpacing = dateGap;
          cell.paddingTop = padDateV;
          cell.paddingBottom = padDateV;
          cell.paddingLeft = padCellH;
          cell.paddingRight = padCellH;
        } else if (col.type === "alarm") {
          cell.layoutMode = "HORIZONTAL";
          cell.itemSpacing = Math.round(4 * s);
          cell.paddingTop = padAlarm;
          cell.paddingBottom = padAlarm;
          cell.paddingLeft = padAlarm;
          cell.paddingRight = padAlarm;
        } else if (col.type === "dual") {
          cell.layoutMode = "HORIZONTAL";
          cell.itemSpacing = dualGap;
          cell.paddingTop = padCellV;
          cell.paddingBottom = padCellV;
          cell.paddingLeft = padCellH;
          cell.paddingRight = padCellH;
        } else {
          cell.layoutMode = "HORIZONTAL";
          cell.itemSpacing = Math.round(4 * s);
          cell.paddingTop = padCellV;
          cell.paddingBottom = padCellV;
          cell.paddingLeft = padCellH;
          cell.paddingRight = padCellH;
        }
        contRow.appendChild(cell);
        applyCellSizing(cell, ci, contH);
        if (col.type === "alarm") {
          const { level, label } = resolveAlarmLevelAndLabel(rawVal);
          const palette = alarmPaints[level];
          const tag = figma.createFrame();
          tag.name = "alarmTag";
          tag.layoutMode = "HORIZONTAL";
          tag.primaryAxisSizingMode = "AUTO";
          tag.counterAxisSizingMode = "AUTO";
          tag.primaryAxisAlignItems = "CENTER";
          tag.counterAxisAlignItems = "CENTER";
          tag.itemSpacing = 0;
          tag.paddingTop = tagPadV;
          tag.paddingBottom = tagPadV;
          tag.paddingLeft = tagPadH;
          tag.paddingRight = tagPadH;
          tag.fills = [palette.bg];
          tag.strokes = [palette.border];
          tag.strokeWeight = tagStrokeW;
          tag.strokeAlign = "INSIDE";
          cell.appendChild(tag);
          const t = await makeTextNode(
            tag,
            label,
            fonts.bold,
            xsFs,
            palette.text,
            "font/size/xs",
            "font/weight/bold"
          );
          t.name = label;
        } else if (col.type === "dual") {
          const [leftVal, rightVal] = splitDualCell(rawVal);
          const t1 = await makeTextNode(
            cell,
            leftVal,
            fonts.medium,
            baseFs,
            textPrimaryPaint,
            "font/size/base",
            "font/weight/medium"
          );
          t1.name = "Row Data Left";
          const div = figma.createRectangle();
          div.name = "divider";
          div.resizeWithoutConstraints(divW, divH);
          div.cornerRadius = divR;
          div.strokes = [];
          div.fills = [dividerPaint];
          cell.appendChild(div);
          const t2 = await makeTextNode(
            cell,
            rightVal,
            fonts.medium,
            baseFs,
            textPrimaryPaint,
            "font/size/base",
            "font/weight/medium"
          );
          t2.name = "Row Data Right";
          if (col.widthMode !== "hug") {
            t1.layoutSizingHorizontal = "FILL";
            t2.layoutSizingHorizontal = "FILL";
          }
        } else if (col.type === "date") {
          const [topStr, bottomStr] = splitDateCell(rawVal);
          const tTop = await makeTextNode(
            cell,
            topStr,
            fonts.medium,
            baseFs,
            textPrimaryPaint,
            "font/size/base",
            "font/weight/medium"
          );
          tTop.name = "Row Data Time";
          if (bottomStr) {
            const tBot = await makeTextNode(
              cell,
              bottomStr,
              fonts.medium,
              smFs,
              textSecondaryPaint,
              "font/size/sm",
              "font/weight/medium"
            );
            tBot.name = "Row Data Date";
          }
        } else {
          const t = await makeTextNode(
            cell,
            rawVal || "--",
            fonts.medium,
            baseFs,
            textPrimaryPaint,
            "font/size/base",
            "font/weight/medium"
          );
          t.name = "Row Data";
        }
        trackHugCell(cell, ci);
      }
    }
    for (const [ci, cells] of hugCellsByCol.entries()) {
      const colW = Math.max(Math.round(40 * s), hugMaxWByCol.get(ci) || Math.round(80 * s));
      const isDualCol = ((_b = cols[ci]) == null ? void 0 : _b.type) === "dual";
      for (const cell of cells) {
        cell.layoutSizingHorizontal = "FIXED";
        cell.resizeWithoutConstraints(colW, cell.height);
        cell.layoutSizingVertical = "FILL";
        if (isDualCol) {
          for (const ch of cell.children) {
            if (ch.type === "TEXT") {
              ch.layoutSizingHorizontal = "FILL";
            }
          }
        }
      }
    }
    tableFrame.x = Math.round(pad);
    tableFrame.y = Math.round(tableFrame.height < availH ? pad + (availH - tableFrame.height) / 2 : pad);
  }

  // src/tokenRegistry.ts
  var TOKEN_REGISTRY = {
    "text/secondary/color": {
      "coll": "Semantic Color Scheme",
      "name": "text/secondary/color",
      "key": "a6cbae2af866b242892ac6e487948a0c90f4b921",
      "type": "COLOR",
      "val4k": {
        "r": 1,
        "g": 1,
        "b": 1,
        "a": 0.88
      }
    },
    "text/muted/color": {
      "coll": "Semantic Color Scheme",
      "name": "text/muted/color",
      "key": "1abe61fea0ba77fa341070aea37ea1f7b8c39016",
      "type": "COLOR",
      "val4k": {
        "r": 1,
        "g": 1,
        "b": 1,
        "a": 0.65
      }
    },
    "content/subtle/background": {
      "coll": "Semantic Color Scheme",
      "name": "content/subtle/background",
      "key": "cf3d35ff4870c10a93be110ed2524b41d8d3e759",
      "type": "COLOR",
      "val4k": {
        "r": 0.109804,
        "g": 0.27451,
        "b": 0.572549,
        "a": 0.75
      }
    },
    "data/blue/100": {
      "coll": "Semantic Color Scheme",
      "name": "data/blue/100",
      "key": "d39893c21f6d2ce17833a39934740c1c61cf0070",
      "type": "COLOR",
      "val4k": {
        "r": 0,
        "g": 0.666667,
        "b": 1,
        "a": 1
      }
    },
    "data/yellow/100": {
      "coll": "Semantic Color Scheme",
      "name": "data/yellow/100",
      "key": "a6867426a04ed86ad984edadaa2eb17b767de928",
      "type": "COLOR",
      "val4k": {
        "r": 0.992157,
        "g": 0.760784,
        "b": 0.211765,
        "a": 1
      }
    },
    "data/green/100": {
      "coll": "Semantic Color Scheme",
      "name": "data/green/100",
      "key": "7cc5a30af836ed5a961449fde53d14edad9d5815",
      "type": "COLOR",
      "val4k": {
        "r": 0.031373,
        "g": 1,
        "b": 0.737255,
        "a": 1
      }
    },
    "data/red/100": {
      "coll": "Semantic Color Scheme",
      "name": "data/red/100",
      "key": "83fb2413c721448c6994fa0ab6328c021e01af34",
      "type": "COLOR",
      "val4k": {
        "r": 0.972549,
        "g": 0.291765,
        "b": 0.291765,
        "a": 1
      }
    },
    "data/blue-deep/50": {
      "coll": "Semantic Color Scheme",
      "name": "data/blue-deep/50",
      "key": "43a3626a7b6d422d4fb9ef7a7a7454ef095cba69",
      "type": "COLOR",
      "val4k": {
        "r": 0,
        "g": 0.313726,
        "b": 0.788235,
        "a": 0.5
      }
    },
    "data/yellow-deep/50": {
      "coll": "Semantic Color Scheme",
      "name": "data/yellow-deep/50",
      "key": "494a3f4add1009a803de2376e6ec480dcad39452",
      "type": "COLOR",
      "val4k": {
        "r": 0.415686,
        "g": 0.294118,
        "b": 7843e-6,
        "a": 0.5
      }
    },
    "data/red/50": {
      "coll": "Semantic Color Scheme",
      "name": "data/red/50",
      "key": "16d915fed08a39b3e2d6c4f138f7b53df43991ff",
      "type": "COLOR",
      "val4k": {
        "r": 0.972549,
        "g": 0.291765,
        "b": 0.291765,
        "a": 0.5
      }
    },
    "data/green-deep/50": {
      "coll": "Semantic Color Scheme",
      "name": "data/green-deep/50",
      "key": "d08378260496889ee1b39f426c8cce75fa665dc4",
      "type": "COLOR",
      "val4k": {
        "r": 0,
        "g": 0.32,
        "b": 0.203011,
        "a": 0.5
      }
    },
    "data/blue-light/100": {
      "coll": "Semantic Color Scheme",
      "name": "data/blue-light/100",
      "key": "35d09e70be8391d5d12e5502f050a88686f7e8aa",
      "type": "COLOR",
      "val4k": {
        "r": 0.568627,
        "g": 0.886275,
        "b": 1,
        "a": 1
      }
    },
    "data/blue-deep/0": {
      "coll": "Semantic Color Scheme",
      "name": "data/blue-deep/0",
      "key": "2e60035805b200b09382cee0237791eb30093e2a",
      "type": "COLOR",
      "val4k": {
        "r": 0,
        "g": 0.313726,
        "b": 0.788235,
        "a": 0
      }
    },
    "data/yellow-deep/0": {
      "coll": "Semantic Color Scheme",
      "name": "data/yellow-deep/0",
      "key": "24080f8c00dd38cf1a149972506f1bacade846d9",
      "type": "COLOR",
      "val4k": {
        "r": 0.415686,
        "g": 0.294118,
        "b": 7843e-6,
        "a": 0
      }
    },
    "data/green-deep/0": {
      "coll": "Semantic Color Scheme",
      "name": "data/green-deep/0",
      "key": "7aed51c4c17f6566cdf6f0e87ce1667f01058702",
      "type": "COLOR",
      "val4k": {
        "r": 0,
        "g": 0.32,
        "b": 0.203011,
        "a": 0
      }
    },
    "data/red/0": {
      "coll": "Semantic Color Scheme",
      "name": "data/red/0",
      "key": "33172ccc49b23433cde4c23ca5f236cf45862528",
      "type": "COLOR",
      "val4k": {
        "r": 0.972549,
        "g": 0.291765,
        "b": 0.291765,
        "a": 0
      }
    },
    "data/blue-deep/100": {
      "coll": "Semantic Color Scheme",
      "name": "data/blue-deep/100",
      "key": "07bec3587fdb90c042f24cfc4d87b509ca00f3c8",
      "type": "COLOR",
      "val4k": {
        "r": 0,
        "g": 0.313726,
        "b": 0.788235,
        "a": 1
      }
    },
    "data/orange/100": {
      "coll": "Semantic Color Scheme",
      "name": "data/orange/100",
      "key": "dd5e5fd23f34b948761160b78592a64e84c769de",
      "type": "COLOR",
      "val4k": {
        "r": 0.992157,
        "g": 0.478431,
        "b": 0.227451,
        "a": 1
      }
    },
    "data/yellow-deep/100": {
      "coll": "Semantic Color Scheme",
      "name": "data/yellow-deep/100",
      "key": "fc1365a20ec542da15d4a1307ef85e1ce4fef8d3",
      "type": "COLOR",
      "val4k": {
        "r": 0.415686,
        "g": 0.294118,
        "b": 7843e-6,
        "a": 1
      }
    },
    "data/blue/50": {
      "coll": "Semantic Color Scheme",
      "name": "data/blue/50",
      "key": "2357b5d33318d4329d3a9fbcfc1425b908f72f62",
      "type": "COLOR",
      "val4k": {
        "r": 0,
        "g": 0.666667,
        "b": 1,
        "a": 0.5
      }
    },
    "data/blue/0": {
      "coll": "Semantic Color Scheme",
      "name": "data/blue/0",
      "key": "de03b3abbd3a7169b1841b8c60b0e4431abfff77",
      "type": "COLOR",
      "val4k": {
        "r": 0,
        "g": 0.666667,
        "b": 1,
        "a": 0
      }
    },
    "data/yellow/50": {
      "coll": "Semantic Color Scheme",
      "name": "data/yellow/50",
      "key": "d45d582318810324f228d79bb86b18c8f0a825ff",
      "type": "COLOR",
      "val4k": {
        "r": 0.992157,
        "g": 0.760784,
        "b": 0.211765,
        "a": 0.5
      }
    },
    "data/yellow/0": {
      "coll": "Semantic Color Scheme",
      "name": "data/yellow/0",
      "key": "d5ba22f37de67c3fd5d06559c23e2449ed78ac0f",
      "type": "COLOR",
      "val4k": {
        "r": 0.992157,
        "g": 0.760784,
        "b": 0.211765,
        "a": 0
      }
    },
    "data/green-deep/100": {
      "coll": "Semantic Color Scheme",
      "name": "data/green-deep/100",
      "key": "609e01fdf9f02ece11e085d18055742e840aaab1",
      "type": "COLOR",
      "val4k": {
        "r": 0,
        "g": 0.32,
        "b": 0.203011,
        "a": 1
      }
    },
    "data/green/50": {
      "coll": "Semantic Color Scheme",
      "name": "data/green/50",
      "key": "bd089a7220a6c3fc327c11cc82989c91066c3df5",
      "type": "COLOR",
      "val4k": {
        "r": 0.031373,
        "g": 1,
        "b": 0.737255,
        "a": 0.5
      }
    },
    "data/green/0": {
      "coll": "Semantic Color Scheme",
      "name": "data/green/0",
      "key": "4a4e17c137f1ae50272f9e04b5856e97e6e08860",
      "type": "COLOR",
      "val4k": {
        "r": 0.031373,
        "g": 1,
        "b": 0.737255,
        "a": 0
      }
    },
    "data/green-deep/25": {
      "coll": "Semantic Color Scheme",
      "name": "data/green-deep/25",
      "key": "d1db7487bbfb17648cdae4a886688396603737ef",
      "type": "COLOR",
      "val4k": {
        "r": 0,
        "g": 0.32,
        "b": 0.203011,
        "a": 0.25
      }
    },
    "data/green/25": {
      "coll": "Semantic Color Scheme",
      "name": "data/green/25",
      "key": "77cca8f8d331ee3ebb656b605284a7bd131d86ee",
      "type": "COLOR",
      "val4k": {
        "r": 0.031373,
        "g": 1,
        "b": 0.737255,
        "a": 0.25
      }
    },
    "data/red/25": {
      "coll": "Semantic Color Scheme",
      "name": "data/red/25",
      "key": "50b85e4d61b2e00557fb150c14c0320f8c2bfcff",
      "type": "COLOR",
      "val4k": {
        "r": 0.972549,
        "g": 0.291765,
        "b": 0.291765,
        "a": 0.25
      }
    },
    "data/yellow-deep/25": {
      "coll": "Semantic Color Scheme",
      "name": "data/yellow-deep/25",
      "key": "0e8b059d1309f5eda29f7787e4b121f18f70d2cd",
      "type": "COLOR",
      "val4k": {
        "r": 0.415686,
        "g": 0.294118,
        "b": 7843e-6,
        "a": 0.25
      }
    },
    "data/yellow/25": {
      "coll": "Semantic Color Scheme",
      "name": "data/yellow/25",
      "key": "320bb1ae061a78a75b5d6b4121bedf11e58cce59",
      "type": "COLOR",
      "val4k": {
        "r": 0.992157,
        "g": 0.760784,
        "b": 0.211765,
        "a": 0.25
      }
    },
    "data/blue-deep/25": {
      "coll": "Semantic Color Scheme",
      "name": "data/blue-deep/25",
      "key": "6d2f1122ffe5a3436f682835158173474a4c9f0e",
      "type": "COLOR",
      "val4k": {
        "r": 0,
        "g": 0.313726,
        "b": 0.788235,
        "a": 0.25
      }
    },
    "data/orange/50": {
      "coll": "Semantic Color Scheme",
      "name": "data/orange/50",
      "key": "2e9808e2788472a659e5ea9630539d508c917496",
      "type": "COLOR",
      "val4k": {
        "r": 0.992157,
        "g": 0.478431,
        "b": 0.227451,
        "a": 0.5
      }
    },
    "data/orange/0": {
      "coll": "Semantic Color Scheme",
      "name": "data/orange/0",
      "key": "68123850991675d67fed637e6742b291ad467330",
      "type": "COLOR",
      "val4k": {
        "r": 0.992157,
        "g": 0.478431,
        "b": 0.227451,
        "a": 0
      }
    },
    "data/orange/25": {
      "coll": "Semantic Color Scheme",
      "name": "data/orange/25",
      "key": "0296d55b9268cf7a1d7b8e2f72a057993844ccb8",
      "type": "COLOR",
      "val4k": {
        "r": 0.992157,
        "g": 0.478431,
        "b": 0.227451,
        "a": 0.25
      }
    },
    "data/blue/25": {
      "coll": "Semantic Color Scheme",
      "name": "data/blue/25",
      "key": "8f05cbe1cd32143551260aa925a281a97b76a025",
      "type": "COLOR",
      "val4k": {
        "r": 0,
        "g": 0.666667,
        "b": 1,
        "a": 0.25
      }
    },
    "data/violet/100": {
      "coll": "Semantic Color Scheme",
      "name": "data/violet/100",
      "key": "737f4b00eb74ffe586d7cc454d6fcb751d8d8c83",
      "type": "COLOR",
      "val4k": {
        "r": 0.673219,
        "g": 0.374936,
        "b": 0.917646,
        "a": 1
      }
    },
    "data/violet/50": {
      "coll": "Semantic Color Scheme",
      "name": "data/violet/50",
      "key": "2f522c78ccdefb3720618df8c3e5a2c2f71124ac",
      "type": "COLOR",
      "val4k": {
        "r": 0.673219,
        "g": 0.374936,
        "b": 0.917646,
        "a": 0.5
      }
    },
    "data/violet/25": {
      "coll": "Semantic Color Scheme",
      "name": "data/violet/25",
      "key": "f23208719671178a441f847779dbc643218ad0ad",
      "type": "COLOR",
      "val4k": {
        "r": 0.673219,
        "g": 0.374936,
        "b": 0.917646,
        "a": 0.25
      }
    },
    "data/violet/0": {
      "coll": "Semantic Color Scheme",
      "name": "data/violet/0",
      "key": "e58bc3939941f33cb2f0a1732c950ccb8d0b912b",
      "type": "COLOR",
      "val4k": {
        "r": 0.673219,
        "g": 0.374936,
        "b": 0.917646,
        "a": 0
      }
    },
    "data/blue-light/25": {
      "coll": "Semantic Color Scheme",
      "name": "data/blue-light/25",
      "key": "65314fe457ee875bf4cb5357885bcaca29463d97",
      "type": "COLOR",
      "val4k": {
        "r": 0.568627,
        "g": 0.886275,
        "b": 1,
        "a": 0.25
      }
    },
    "data/white": {
      "coll": "Semantic Color Scheme",
      "name": "data/white",
      "key": "a172b2cd0e9f35990d59c281850619f5145970a3",
      "type": "COLOR",
      "val4k": {
        "r": 1,
        "g": 1,
        "b": 1,
        "a": 1
      }
    },
    "data/red-deep/0": {
      "coll": "Semantic Color Scheme",
      "name": "data/red-deep/0",
      "key": "b808ab2d989f9c00ac8dcab33312b66073503de6",
      "type": "COLOR",
      "val4k": {
        "r": 0.651099,
        "g": 0.147571,
        "b": 0.147571,
        "a": 0
      }
    },
    "data/red-deep/25": {
      "coll": "Semantic Color Scheme",
      "name": "data/red-deep/25",
      "key": "2cb43e66c63c65abcad4954d7a6ba6e1cd9c2d68",
      "type": "COLOR",
      "val4k": {
        "r": 0.651099,
        "g": 0.147571,
        "b": 0.147571,
        "a": 0.25
      }
    },
    "data/red-deep/50": {
      "coll": "Semantic Color Scheme",
      "name": "data/red-deep/50",
      "key": "58409ee866512da56be8a3c04c884c8c8987f33c",
      "type": "COLOR",
      "val4k": {
        "r": 0.651099,
        "g": 0.147571,
        "b": 0.147571,
        "a": 0.5
      }
    },
    "data/red-deep/100": {
      "coll": "Semantic Color Scheme",
      "name": "data/red-deep/100",
      "key": "b623421c6119d548094e114e76f0b10fe98bd552",
      "type": "COLOR",
      "val4k": {
        "r": 0.651099,
        "g": 0.147571,
        "b": 0.147571,
        "a": 1
      }
    },
    "data/blue-light/50": {
      "coll": "Semantic Color Scheme",
      "name": "data/blue-light/50",
      "key": "0bafeb0a592a7b4e8a3e4a0b94223fa69dfd4279",
      "type": "COLOR",
      "val4k": {
        "r": 0.568627,
        "g": 0.886275,
        "b": 1,
        "a": 0.5
      }
    },
    "data/blue-light/0": {
      "coll": "Semantic Color Scheme",
      "name": "data/blue-light/0",
      "key": "0c3f18fc0ec88a6a1aba1a9080865c9642d91aa7",
      "type": "COLOR",
      "val4k": {
        "r": 0.568627,
        "g": 0.886275,
        "b": 1,
        "a": 0
      }
    },
    "font/family/base": {
      "coll": "Semantic Common",
      "name": "font/family/base",
      "key": "59235caa90684dd7e3394d5cb3a6b10c7fadaad3",
      "type": "STRING",
      "val4k": "OPPO Sans 4.0",
      "val1k": "OPPO Sans 4.0"
    },
    "font/family/display": {
      "coll": "Semantic Common",
      "name": "font/family/display",
      "key": "8b550e922fd11a9061d5851f1d60c0b46613f003",
      "type": "STRING",
      "val4k": "Alimama ShuHeiTi",
      "val1k": "Alimama ShuHeiTi"
    },
    "font/size/xs": {
      "coll": "Semantic Common",
      "name": "font/size/xs",
      "key": "1a22b1a52d83470e99a9d8d8f98255fafc870f90",
      "type": "FLOAT",
      "val4k": 24,
      "val1k": 12
    },
    "font/size/sm": {
      "coll": "Semantic Common",
      "name": "font/size/sm",
      "key": "e64ae58d6cab905a2dd6035994203d13651b148b",
      "type": "FLOAT",
      "val4k": 28,
      "val1k": 14
    },
    "font/size/base": {
      "coll": "Semantic Common",
      "name": "font/size/base",
      "key": "e0ae6b50ffe9b4a1a57d19931ff19a20808f72b9",
      "type": "FLOAT",
      "val4k": 32,
      "val1k": 16
    },
    "font/size/lg": {
      "coll": "Semantic Common",
      "name": "font/size/lg",
      "key": "4f2545959a13f3224569883951566783611c50f7",
      "type": "FLOAT",
      "val4k": 38,
      "val1k": 18
    },
    "font/size/subheading-2": {
      "coll": "Semantic Common",
      "name": "font/size/subheading-2",
      "key": "dc20baddeb1257b69eaf6e151cde574672aa2544",
      "type": "FLOAT",
      "val4k": 42,
      "val1k": 20
    },
    "font/size/subheading-1": {
      "coll": "Semantic Common",
      "name": "font/size/subheading-1",
      "key": "8baeb3ef9bd897e0f4da1e1a03c710b9e0c4b5cc",
      "type": "FLOAT",
      "val4k": 46,
      "val1k": 24
    },
    "font/size/heading-3": {
      "coll": "Semantic Common",
      "name": "font/size/heading-3",
      "key": "2d1d36f35d9a4468799a425ac03c8322bb391ef5",
      "type": "FLOAT",
      "val4k": 52,
      "val1k": 26
    },
    "font/size/heading-2": {
      "coll": "Semantic Common",
      "name": "font/size/heading-2",
      "key": "d786f2e7fa1beb7fdd08220f30d3489a1c168851",
      "type": "FLOAT",
      "val4k": 60,
      "val1k": 30
    },
    "font/size/heading-1": {
      "coll": "Semantic Common",
      "name": "font/size/heading-1",
      "key": "771fce9e47667c2665e5d34d5069a236cb74b384",
      "type": "FLOAT",
      "val4k": 68,
      "val1k": 34
    },
    "font/weight/light": {
      "coll": "Semantic Common",
      "name": "font/weight/light",
      "key": "80c5cfc6d639f6ba9aa42e4d3a77586881a8f658",
      "type": "FLOAT",
      "val4k": 300,
      "val1k": 300
    },
    "font/weight/normal": {
      "coll": "Semantic Common",
      "name": "font/weight/normal",
      "key": "b6440ede7069a7b8b934c92549ff2da09e9c15a2",
      "type": "FLOAT",
      "val4k": 400,
      "val1k": 400
    },
    "font/weight/medium": {
      "coll": "Semantic Common",
      "name": "font/weight/medium",
      "key": "5c81d4f5132c8d02de377d95414c5b25090c35d3",
      "type": "FLOAT",
      "val4k": 500,
      "val1k": 500
    },
    "font/weight/semibold": {
      "coll": "Semantic Common",
      "name": "font/weight/semibold",
      "key": "a3fea880d0e168da2fb4fc472ba88efd0926c277",
      "type": "FLOAT",
      "val4k": 600,
      "val1k": 600
    },
    "font/weight/bold": {
      "coll": "Semantic Common",
      "name": "font/weight/bold",
      "key": "50ef17c798c0cd820acc8350df2f7b977637c6e1",
      "type": "FLOAT",
      "val4k": 700,
      "val1k": 700
    },
    "spacing/padding/xxxxs": {
      "coll": "Semantic Common",
      "name": "spacing/padding/xxxxs",
      "key": "021c6e2c1186f8d93067b744668a700d5fc88a0b",
      "type": "FLOAT",
      "val4k": 4,
      "val1k": 2
    },
    "spacing/gap/xxxxs": {
      "coll": "Semantic Common",
      "name": "spacing/gap/xxxxs",
      "key": "db5458ef69d37d77a787f48d385b0a5aa5537469",
      "type": "FLOAT",
      "val4k": 4,
      "val1k": 2
    },
    "spacing/padding/xxxs": {
      "coll": "Semantic Common",
      "name": "spacing/padding/xxxs",
      "key": "11980014b5a1d02230766ded96f247018c60265c",
      "type": "FLOAT",
      "val4k": 8,
      "val1k": 4
    },
    "spacing/gap/xxxs": {
      "coll": "Semantic Common",
      "name": "spacing/gap/xxxs",
      "key": "5a991e087d2dc9882b9f9b87c3a940fc542ce5ce",
      "type": "FLOAT",
      "val4k": 8,
      "val1k": 4
    },
    "spacing/padding/xxs": {
      "coll": "Semantic Common",
      "name": "spacing/padding/xxs",
      "key": "cd9b52b8f079dfb46f7773ce191628cf2b9b8405",
      "type": "FLOAT",
      "val4k": 12,
      "val1k": 6
    },
    "spacing/gap/xxs": {
      "coll": "Semantic Common",
      "name": "spacing/gap/xxs",
      "key": "f9d15af5c8217e6f5c9dbc70b4905c40e4f472f1",
      "type": "FLOAT",
      "val4k": 12,
      "val1k": 6
    },
    "spacing/padding/xs": {
      "coll": "Semantic Common",
      "name": "spacing/padding/xs",
      "key": "29ce10d7bc7fa5a965927664060007a7e0378077",
      "type": "FLOAT",
      "val4k": 16,
      "val1k": 8
    },
    "spacing/gap/xs": {
      "coll": "Semantic Common",
      "name": "spacing/gap/xs",
      "key": "31836d3907785f4297ccc11958eeec123bc7726f",
      "type": "FLOAT",
      "val4k": 16,
      "val1k": 8
    },
    "spacing/padding/sm": {
      "coll": "Semantic Common",
      "name": "spacing/padding/sm",
      "key": "12c48ee659438a0f8c6dfc1f8c3c51b49d3fb5b1",
      "type": "FLOAT",
      "val4k": 20,
      "val1k": 10
    },
    "spacing/gap/sm": {
      "coll": "Semantic Common",
      "name": "spacing/gap/sm",
      "key": "7ee06ef2b0e64859f99e0fcf438044ab96b4ac47",
      "type": "FLOAT",
      "val4k": 20,
      "val1k": 10
    },
    "spacing/padding/base": {
      "coll": "Semantic Common",
      "name": "spacing/padding/base",
      "key": "2a89abe87ddb20a5cf60f3f860d125a480356aef",
      "type": "FLOAT",
      "val4k": 24,
      "val1k": 12
    },
    "spacing/gap/base": {
      "coll": "Semantic Common",
      "name": "spacing/gap/base",
      "key": "a70d66cc45c2b0682bbb15e489e58fe9f7c9b1c7",
      "type": "FLOAT",
      "val4k": 24,
      "val1k": 12
    },
    "spacing/padding/ms": {
      "coll": "Semantic Common",
      "name": "spacing/padding/ms",
      "key": "de93410b9bea364eda65eef6e8a99387d85462c0",
      "type": "FLOAT",
      "val4k": 32,
      "val1k": 16
    },
    "spacing/gap/ms": {
      "coll": "Semantic Common",
      "name": "spacing/gap/ms",
      "key": "d1f7821d474af1c48f783d9828720f1ec3c167a4",
      "type": "FLOAT",
      "val4k": 32,
      "val1k": 16
    },
    "spacing/padding/md": {
      "coll": "Semantic Common",
      "name": "spacing/padding/md",
      "key": "03986d47cb89655d33cc3bf229acc5b005ade4fa",
      "type": "FLOAT",
      "val4k": 48,
      "val1k": 24
    },
    "spacing/gap/md": {
      "coll": "Semantic Common",
      "name": "spacing/gap/md",
      "key": "a669f3c02a811d948a3ad5d974a276b5ec14023b",
      "type": "FLOAT",
      "val4k": 48,
      "val1k": 24
    },
    "spacing/padding/lg": {
      "coll": "Semantic Common",
      "name": "spacing/padding/lg",
      "key": "30ad95383c52609c1cb3cb394c60779d0fa65cd6",
      "type": "FLOAT",
      "val4k": 56,
      "val1k": 28
    },
    "spacing/gap/lg": {
      "coll": "Semantic Common",
      "name": "spacing/gap/lg",
      "key": "a506f89d505f262d58f9823213adff95d8147943",
      "type": "FLOAT",
      "val4k": 56,
      "val1k": 28
    },
    "radius/none": {
      "coll": "Semantic Common",
      "name": "radius/none",
      "key": "5d91ef2bf0acc5227c9a793336c0f126e4c16abb",
      "type": "FLOAT",
      "val4k": 0,
      "val1k": 0
    },
    "radius/sm": {
      "coll": "Semantic Common",
      "name": "radius/sm",
      "key": "bb9510322f9ec2819dba9163ff0aba60957ec436",
      "type": "FLOAT",
      "val4k": 4,
      "val1k": 2
    },
    "radius/md": {
      "coll": "Semantic Common",
      "name": "radius/md",
      "key": "58bc3481bfc7ec21f7e82e783cffc4ab7822fb2f",
      "type": "FLOAT",
      "val4k": 6,
      "val1k": 3
    },
    "radius/lg": {
      "coll": "Semantic Common",
      "name": "radius/lg",
      "key": "1c945aabc3baba3a1e307a439fa4bef40769f217",
      "type": "FLOAT",
      "val4k": 8,
      "val1k": 4
    },
    "radius/full": {
      "coll": "Semantic Common",
      "name": "radius/full",
      "key": "7fdacdd422330c8d281279ed9de2f7f7400f3b72",
      "type": "FLOAT",
      "val4k": 9999,
      "val1k": 9999
    },
    "border/width/thin": {
      "coll": "Semantic Common",
      "name": "border/width/thin",
      "key": "03ac074a567ab8ccc2fafd981ea9644b882b39b3",
      "type": "FLOAT",
      "val4k": 1,
      "val1k": 1
    },
    "border/width/base": {
      "coll": "Semantic Common",
      "name": "border/width/base",
      "key": "451b2f03c5e2281228ea0f8e38ed08e2bf15c1e5",
      "type": "FLOAT",
      "val4k": 2,
      "val1k": 1
    },
    "content/background": {
      "coll": "Semantic Color Scheme",
      "name": "content/background",
      "key": "a762ef819b400941e58a5555e93935db7a8aaba3",
      "type": "COLOR",
      "val4k": {
        "r": 0.039452,
        "g": 0.095342,
        "b": 0.200548,
        "a": 0.8
      }
    },
    "content/color": {
      "coll": "Semantic Color Scheme",
      "name": "content/color",
      "key": "4c33164dfa3e5f10b5bd0ef57299371aa69121fd",
      "type": "COLOR",
      "val4k": {
        "r": 1,
        "g": 1,
        "b": 1,
        "a": 1
      }
    },
    "content/border/color": {
      "coll": "Semantic Color Scheme",
      "name": "content/border/color",
      "key": "4b8b45f37f6f7572a74b12c1a7fccaaf8d8f254b",
      "type": "COLOR",
      "val4k": {
        "r": 0.411765,
        "g": 0.803922,
        "b": 1,
        "a": 0.12
      }
    },
    "content/subtle/hover/background": {
      "coll": "Semantic Color Scheme",
      "name": "content/subtle/hover/background",
      "key": "c202216e16fc41b9a981893890b20e9c7fb9d8ed",
      "type": "COLOR",
      "val4k": {
        "r": 0.109804,
        "g": 0.27451,
        "b": 0.572549,
        "a": 1
      }
    },
    "content/subtle/border/color": {
      "coll": "Semantic Color Scheme",
      "name": "content/subtle/border/color",
      "key": "9b8af1719c36a437fe91887ca2c092bbea43dedc",
      "type": "COLOR",
      "val4k": {
        "r": 0.411765,
        "g": 0.803922,
        "b": 1,
        "a": 0.12
      }
    },
    "content/hover/background": {
      "coll": "Semantic Color Scheme",
      "name": "content/hover/background",
      "key": "14380de050e4f7808a08c506a44c3bf7bc588c66",
      "type": "COLOR",
      "val4k": {
        "r": 0.109804,
        "g": 0.27451,
        "b": 0.572549,
        "a": 1
      }
    },
    "content/hover/color": {
      "coll": "Semantic Color Scheme",
      "name": "content/hover/color",
      "key": "c9a15770db9cabf50a98df4c80cd5d3a8935a595",
      "type": "COLOR",
      "val4k": {
        "r": 1,
        "g": 1,
        "b": 1,
        "a": 0.88
      }
    },
    "content/hover/border/color": {
      "coll": "Semantic Color Scheme",
      "name": "content/hover/border/color",
      "key": "4f0b3c02dad110a108f90cf97cb60eaebcdad79a",
      "type": "COLOR",
      "val4k": {
        "r": 0.411765,
        "g": 0.803922,
        "b": 1,
        "a": 0.12
      }
    },
    "content/active/background": {
      "coll": "Semantic Color Scheme",
      "name": "content/active/background",
      "key": "96f7923c96a5c1e907a9af78ff398f5ac812281d",
      "type": "COLOR",
      "val4k": {
        "r": 0.109804,
        "g": 0.27451,
        "b": 0.572549,
        "a": 1
      }
    },
    "content/active/color": {
      "coll": "Semantic Color Scheme",
      "name": "content/active/color",
      "key": "44d7b4300b04a86032543787ae5b95e02b1f71f2",
      "type": "COLOR",
      "val4k": {
        "r": 1,
        "g": 1,
        "b": 1,
        "a": 1
      }
    },
    "content/active/border/color": {
      "coll": "Semantic Color Scheme",
      "name": "content/active/border/color",
      "key": "5645cd0cdaa642ce5975df6b820f2ff278810bad",
      "type": "COLOR",
      "val4k": {
        "r": 0.411765,
        "g": 0.803922,
        "b": 1,
        "a": 0.5
      }
    },
    "content/focus/color": {
      "coll": "Semantic Color Scheme",
      "name": "content/focus/color",
      "key": "5f99dc8135c6095360233a57bc8dd7d3c5dd508d",
      "type": "COLOR",
      "val4k": {
        "r": 0.992157,
        "g": 0.760784,
        "b": 0.211765,
        "a": 1
      }
    },
    "surface/decoration/background": {
      "coll": "Semantic Color Scheme",
      "name": "surface/decoration/background",
      "key": "18678c2b53d7f8e3971c68715d77dbca96e2f849",
      "type": "COLOR",
      "val4k": {
        "r": 0.039452,
        "g": 0.095342,
        "b": 0.200548,
        "a": 1
      }
    },
    "surface/mask/from": {
      "coll": "Semantic Color Scheme",
      "name": "surface/mask/from",
      "key": "0ef7aec094a6e35ac89cc0e48405fa34a58e44c8",
      "type": "COLOR",
      "val4k": {
        "r": 0.039452,
        "g": 0.095342,
        "b": 0.200548,
        "a": 0.65
      }
    },
    "surface/mask/to": {
      "coll": "Semantic Color Scheme",
      "name": "surface/mask/to",
      "key": "c8c3db7047c77c6672470e6ba1b4106e167f1c06",
      "type": "COLOR",
      "val4k": {
        "r": 0.039452,
        "g": 0.095342,
        "b": 0.200548,
        "a": 0
      }
    },
    "surface/divider/color": {
      "coll": "Semantic Color Scheme",
      "name": "surface/divider/color",
      "key": "7a21bb1ff9563cef72381821b7340fd01c85ee8b",
      "type": "COLOR",
      "val4k": {
        "r": 1,
        "g": 1,
        "b": 1,
        "a": 0.25
      }
    },
    "surface/border/color": {
      "coll": "Semantic Color Scheme",
      "name": "surface/border/color",
      "key": "edaaf9ef26915f950fbd3159117c42bf6673e651",
      "type": "COLOR",
      "val4k": {
        "r": 0.411765,
        "g": 0.803922,
        "b": 1,
        "a": 1
      }
    },
    "surface/fill/100": {
      "coll": "Semantic Color Scheme",
      "name": "surface/fill/100",
      "key": "bf321a2bd37f293f61976dba3c3a5de1c9a08011",
      "type": "COLOR",
      "val4k": {
        "r": 0.109804,
        "g": 0.27451,
        "b": 0.572549,
        "a": 1
      }
    },
    "surface/fill/75": {
      "coll": "Semantic Color Scheme",
      "name": "surface/fill/75",
      "key": "d91dc5ab16fd9e713db80206517cedba8b93b3fc",
      "type": "COLOR",
      "val4k": {
        "r": 0.109804,
        "g": 0.27451,
        "b": 0.572549,
        "a": 0.75
      }
    },
    "surface/fill/50": {
      "coll": "Semantic Color Scheme",
      "name": "surface/fill/50",
      "key": "1a510025dbde2dcc383507c4a891e1fa6ac1f6b4",
      "type": "COLOR",
      "val4k": {
        "r": 0.109804,
        "g": 0.27451,
        "b": 0.572549,
        "a": 0.5
      }
    },
    "surface/fill/35": {
      "coll": "Semantic Color Scheme",
      "name": "surface/fill/35",
      "key": "4e2a5a698cce82b0bf170f8fee1ea0b3d9afa5f9",
      "type": "COLOR",
      "val4k": {
        "r": 0.109804,
        "g": 0.27451,
        "b": 0.572549,
        "a": 0.35
      }
    },
    "text/color": {
      "coll": "Semantic Color Scheme",
      "name": "text/color",
      "key": "8877143bf26739dc55b393fe11803e5bc59fc32f",
      "type": "COLOR",
      "val4k": {
        "r": 1,
        "g": 1,
        "b": 1,
        "a": 1
      }
    },
    "chart/tooltip/radius": {
      "coll": "Component Common",
      "name": "chart/tooltip/radius",
      "key": "9f0884fa5146c96f5d71823d3286798700d9590e",
      "type": "FLOAT",
      "val4k": 4
    },
    "chart/axis/primary/color": {
      "coll": "Component Color Scheme",
      "name": "chart/axis/primary/color",
      "key": "9c5118b5cc2cd7393da74667a203333aa07bfa3d",
      "type": "COLOR",
      "val4k": {
        "r": 0.109804,
        "g": 0.27451,
        "b": 0.572549,
        "a": 1
      }
    },
    "chart/axis/secondary/color": {
      "coll": "Component Color Scheme",
      "name": "chart/axis/secondary/color",
      "key": "20acd3905452c04d2e5102fc692b090028effc36",
      "type": "COLOR",
      "val4k": {
        "r": 0.109804,
        "g": 0.27451,
        "b": 0.572549,
        "a": 0.75
      }
    },
    "chart/axis/text/color": {
      "coll": "Component Color Scheme",
      "name": "chart/axis/text/color",
      "key": "87434f67446e201fa3c5c67bde221596d2893834",
      "type": "COLOR",
      "val4k": {
        "r": 1,
        "g": 1,
        "b": 1,
        "a": 0.88
      }
    },
    "tooltip/background": {
      "coll": "Component Color Scheme",
      "name": "tooltip/background",
      "key": "797269df7618590524c450d80509596d65443d30",
      "type": "COLOR",
      "val4k": {
        "r": 0.039216,
        "g": 0.094118,
        "b": 0.2,
        "a": 0.9
      }
    },
    "chart/progress/left/color": {
      "coll": "Component Color Scheme",
      "name": "chart/progress/left/color",
      "key": "1e38c01dacdef579e771d492d867bcb597f7d0d0",
      "type": "COLOR",
      "val4k": {
        "r": 0,
        "g": 0.666667,
        "b": 1,
        "a": 1
      }
    },
    "chart/progress/right/color": {
      "coll": "Component Color Scheme",
      "name": "chart/progress/right/color",
      "key": "4dc45140f56afd93e4d5ac0d233657880184837c",
      "type": "COLOR",
      "val4k": {
        "r": 0.992157,
        "g": 0.760784,
        "b": 0.211765,
        "a": 1
      }
    },
    "chart/list/tag-gong/color": {
      "coll": "Component Color Scheme",
      "name": "chart/list/tag-gong/color",
      "key": "5eeee1817b2c0a5e3e593f69b4df37b60e7f1245",
      "type": "COLOR",
      "val4k": {
        "r": 0.992157,
        "g": 0.760784,
        "b": 0.211765,
        "a": 1
      }
    },
    "chart/list/tag-gong/background": {
      "coll": "Component Color Scheme",
      "name": "chart/list/tag-gong/background",
      "key": "346d8d0bed51793b4e8f3f6a155c2941c5ee9176",
      "type": "COLOR",
      "val4k": {
        "r": 0.415686,
        "g": 0.294118,
        "b": 7843e-6,
        "a": 1
      }
    },
    "chart/list/tag-hui/color": {
      "coll": "Component Color Scheme",
      "name": "chart/list/tag-hui/color",
      "key": "43a2fdf316dfba2f60c2a7b485980969544ab71d",
      "type": "COLOR",
      "val4k": {
        "r": 0.031373,
        "g": 1,
        "b": 0.737255,
        "a": 1
      }
    },
    "chart/list/tag-hui/background": {
      "coll": "Component Color Scheme",
      "name": "chart/list/tag-hui/background",
      "key": "288339277fb518297c5a72187ce80ccc24c4a062",
      "type": "COLOR",
      "val4k": {
        "r": 0,
        "g": 0.32,
        "b": 0.203011,
        "a": 1
      }
    },
    "data/black": {
      "coll": "Semantic Color Scheme",
      "name": "data/black",
      "key": "f52a3bb17011224fcdf934719acae90d85d645c5",
      "type": "COLOR",
      "val4k": {
        "r": 0,
        "g": 0,
        "b": 0,
        "a": 1
      }
    },
    "border/width/md": {
      "coll": "Semantic Common",
      "name": "border/width/md",
      "key": "219c3dfd8b4ee9d6ee8f8c2d44a342c2cdf4e152",
      "type": "FLOAT",
      "val4k": 3,
      "val1k": 2
    },
    "border/width/lg": {
      "coll": "Semantic Common",
      "name": "border/width/lg",
      "key": "e789a2e83a38cd214b782e4998bc94a2370147c6",
      "type": "FLOAT",
      "val4k": 4,
      "val1k": 2
    },
    "border/width/xl": {
      "coll": "Semantic Common",
      "name": "border/width/xl",
      "key": "8c0ede0f20519ac3238ddca0f3a5095583f2b3fa",
      "type": "FLOAT",
      "val4k": 6,
      "val1k": 3
    },
    "chart/grid/border/width": {
      "coll": "Component Common",
      "name": "chart/grid/border/width",
      "key": "253a20e8d7c6c83549c8375da5d7c1c35a111a48",
      "type": "FLOAT",
      "val4k": 2
    },
    "chart/axis/border/width": {
      "coll": "Component Common",
      "name": "chart/axis/border/width",
      "key": "effd571daf8ed34d3a2cdc1ae1a663f08c2a181c",
      "type": "FLOAT",
      "val4k": 3
    },
    "chart/line/width": {
      "coll": "Component Common",
      "name": "chart/line/width",
      "key": "00945586aec7b76d0e30840e203910f97a89af45",
      "type": "FLOAT",
      "val4k": 3
    },
    "chart/pie/border/width": {
      "coll": "Component Common",
      "name": "chart/pie/border/width",
      "key": "8c8533d7e0b937fdaf7cbfc7a5e7972c7091e2f3",
      "type": "FLOAT",
      "val4k": 4
    },
    "chart/pie/outer/border/width": {
      "coll": "Component Common",
      "name": "chart/pie/outer/border/width",
      "key": "4553da7ceec9e4f198991c79023fa820d5a82b43",
      "type": "FLOAT",
      "val4k": 6
    },
    "chart/legend/border/width": {
      "coll": "Component Common",
      "name": "chart/legend/border/width",
      "key": "f324f5d892d934c831108b2b36474dad823ee40c",
      "type": "FLOAT",
      "val4k": 2
    },
    "chart/progress/border/width": {
      "coll": "Component Common",
      "name": "chart/progress/border/width",
      "key": "b79074c6b2f098faa2fc7d8c70e10adebd0607df",
      "type": "FLOAT",
      "val4k": 4
    },
    "chart/progress/accent/border/width": {
      "coll": "Component Common",
      "name": "chart/progress/accent/border/width",
      "key": "70f3f92c6348c0c99ba9fb982378e83b6222dee6",
      "type": "FLOAT",
      "val4k": 6
    },
    "border/width/2xl": {
      "coll": "Semantic Common",
      "name": "border/width/2xl",
      "key": "669f343d620ce14a07df7032d53d68e6388be3b8",
      "type": "FLOAT",
      "val4k": 10,
      "val1k": 6
    },
    "border/width/3xl": {
      "coll": "Semantic Common",
      "name": "border/width/3xl",
      "key": "e2178723b23274e9ea3f6570b35cc2f65cc2a4cf",
      "type": "FLOAT",
      "val4k": 16,
      "val1k": 8
    },
    "status/info/color": {
      "coll": "Semantic Color Scheme",
      "name": "status/info/color",
      "key": "94488a274bbbd52934f4038e38f132027c15b672",
      "type": "COLOR",
      "val4k": {
        "r": 0,
        "g": 0.666667,
        "b": 1,
        "a": 1
      }
    },
    "status/info/border/color": {
      "coll": "Semantic Color Scheme",
      "name": "status/info/border/color",
      "key": "2ee36115d0234fdf3d9d01b59e8fd943da6102ae",
      "type": "COLOR",
      "val4k": {
        "r": 0,
        "g": 0.666667,
        "b": 1,
        "a": 0.5
      }
    },
    "status/info/background": {
      "coll": "Semantic Color Scheme",
      "name": "status/info/background",
      "key": "7035903df6d4975a55a1facea565aeb306893d1a",
      "type": "COLOR",
      "val4k": {
        "r": 0,
        "g": 0.313726,
        "b": 0.788235,
        "a": 0.5
      }
    },
    "status/warning/color": {
      "coll": "Semantic Color Scheme",
      "name": "status/warning/color",
      "key": "ddfd87251e18f49401a662b00d8a2385bd7ac55e",
      "type": "COLOR",
      "val4k": {
        "r": 0.992157,
        "g": 0.760784,
        "b": 0.211765,
        "a": 1
      }
    },
    "status/warning/border/color": {
      "coll": "Semantic Color Scheme",
      "name": "status/warning/border/color",
      "key": "92fdde6785d4254fad00717371475f1fccc6d6a1",
      "type": "COLOR",
      "val4k": {
        "r": 0.992157,
        "g": 0.760784,
        "b": 0.211765,
        "a": 0.5
      }
    },
    "status/warning/background": {
      "coll": "Semantic Color Scheme",
      "name": "status/warning/background",
      "key": "a7548bc0ee2527b12e29baadc27f3d61b52eaacf",
      "type": "COLOR",
      "val4k": {
        "r": 0.415686,
        "g": 0.294118,
        "b": 7843e-6,
        "a": 0.5
      }
    },
    "status/error/color": {
      "coll": "Semantic Color Scheme",
      "name": "status/error/color",
      "key": "6c0e75b819d28b89319a503c538656d0c5520d90",
      "type": "COLOR",
      "val4k": {
        "r": 0.972549,
        "g": 0.291765,
        "b": 0.291765,
        "a": 1
      }
    },
    "status/error/border/color": {
      "coll": "Semantic Color Scheme",
      "name": "status/error/border/color",
      "key": "3d9a6d56457f239185039724a56625d3ddb12d00",
      "type": "COLOR",
      "val4k": {
        "r": 0.972549,
        "g": 0.291765,
        "b": 0.291765,
        "a": 0.5
      }
    },
    "status/error/background": {
      "coll": "Semantic Color Scheme",
      "name": "status/error/background",
      "key": "b5e4c92bd4ee69b6914ec0dc74e4a0844e9fa4e6",
      "type": "COLOR",
      "val4k": {
        "r": 0.65098,
        "g": 0.14902,
        "b": 0.14902,
        "a": 0.5
      }
    }
  };

  // src/tokens.ts
  var COMP_COMMON_1K_FALLBACKS = {
    "chart/grid/border/width": 1,
    "chart/axis/border/width": 2,
    "chart/line/width": 2,
    "chart/pie/border/width": 2,
    "chart/pie/outer/border/width": 3,
    "chart/legend/border/width": 1,
    "chart/progress/border/width": 2,
    "chart/tooltip/radius": 2
  };
  var TokenResolver = class {
    constructor() {
      this.localByCollName = /* @__PURE__ */ new Map();
      this.localByName = /* @__PURE__ */ new Map();
      this.localById = /* @__PURE__ */ new Map();
      this.collDefaultModeById = /* @__PURE__ */ new Map();
      this.resolvedCache = /* @__PURE__ */ new Map();
      this.failedKeys = /* @__PURE__ */ new Set();
      this.semCommonColl = null;
      this.mode4kId = null;
      this.mode1kId = null;
      this.enableBind = true;
      this.scaleMode = "4k";
      this.importedCount = 0;
    }
    async init(scaleMode, enableBind) {
      var _a, _b, _c, _d, _e;
      this.scaleMode = scaleMode;
      this.enableBind = enableBind;
      this.localByCollName.clear();
      this.localByName.clear();
      this.localById.clear();
      this.collDefaultModeById.clear();
      this.resolvedCache.clear();
      this.importedCount = 0;
      const [colls, vars] = await Promise.all([
        figma.variables.getLocalVariableCollectionsAsync(),
        figma.variables.getLocalVariablesAsync()
      ]);
      const collNameById = /* @__PURE__ */ new Map();
      for (const c of colls) {
        collNameById.set(c.id, c.name);
        this.collDefaultModeById.set(c.id, c.defaultModeId || ((_a = c.modes[0]) == null ? void 0 : _a.modeId) || "");
        if (c.name === "Semantic Common") {
          this.semCommonColl = c;
          this.mode4kId = (_c = (_b = c.modes.find((m) => m.name === "4k")) == null ? void 0 : _b.modeId) != null ? _c : null;
          this.mode1kId = (_e = (_d = c.modes.find((m) => m.name === "1k")) == null ? void 0 : _d.modeId) != null ? _e : null;
        }
      }
      for (const v of vars) {
        this.localById.set(v.id, v);
        const cName = collNameById.get(v.variableCollectionId) || "";
        this.localByCollName.set(`${cName}::${v.name}`, v);
        if (!this.localByName.has(v.name)) {
          this.localByName.set(v.name, v);
        }
      }
    }
    getStats() {
      let localHits = 0;
      for (const spec of Object.values(TOKEN_REGISTRY)) {
        if (this.localByCollName.has(`${spec.coll}::${spec.name}`)) {
          localHits++;
        }
      }
      return {
        localHits,
        importedHits: this.importedCount,
        fallbackCount: Object.keys(TOKEN_REGISTRY).length - localHits - this.importedCount,
        totalCatalogTokens: Object.keys(TOKEN_REGISTRY).length,
        hasSemanticCommonModes: Boolean(this.semCommonColl && this.mode4kId && this.mode1kId)
      };
    }
    async resolve(tokenName) {
      var _a, _b, _c, _d;
      if (!this.enableBind) return null;
      if (this.resolvedCache.has(tokenName)) {
        return (_a = this.resolvedCache.get(tokenName)) != null ? _a : null;
      }
      const spec = TOKEN_REGISTRY[tokenName];
      let found = null;
      if (spec) {
        found = (_c = (_b = this.localByCollName.get(`${spec.coll}::${spec.name}`)) != null ? _b : this.localByName.get(spec.name)) != null ? _c : null;
        if (!found && spec.key && !this.failedKeys.has(spec.key)) {
          try {
            const imported = await figma.variables.importVariableByKeyAsync(spec.key);
            if (imported) {
              found = imported;
              this.importedCount++;
            } else {
              this.failedKeys.add(spec.key);
            }
          } catch (e) {
            this.failedKeys.add(spec.key);
          }
        }
      } else {
        found = (_d = this.localByName.get(tokenName)) != null ? _d : null;
      }
      this.resolvedCache.set(tokenName, found);
      return found;
    }
    async prewarm(tokenNames) {
      const uniq = Array.from(new Set(tokenNames));
      await Promise.all(uniq.map((name) => this.resolve(name)));
    }
    getCached(tokenName) {
      var _a;
      if (!this.enableBind) return null;
      return (_a = this.resolvedCache.get(tokenName)) != null ? _a : null;
    }
    getEffectiveScale(targetFrame) {
      if (this.scaleMode === "4k" || this.scaleMode === "1k") {
        return this.scaleMode;
      }
      if (targetFrame && this.semCommonColl && this.mode1kId) {
        let cur = targetFrame;
        while (cur && "explicitVariableModes" in cur) {
          const exp = cur.explicitVariableModes;
          if (exp && exp[this.semCommonColl.id] === this.mode1kId) {
            return "1k";
          }
          if (exp && exp[this.semCommonColl.id] === this.mode4kId) {
            return "4k";
          }
          cur = cur.parent;
        }
      }
      return "4k";
    }
    applyScaleMode(rootFrame, scaleMode) {
      if (!this.semCommonColl) return;
      if (scaleMode === "inherit") {
        try {
          rootFrame.clearExplicitVariableModeForCollection(this.semCommonColl);
        } catch (e) {
        }
        return;
      }
      const targetModeId = scaleMode === "1k" ? this.mode1kId : this.mode4kId;
      if (targetModeId) {
        try {
          rootFrame.setExplicitVariableModeForCollection(this.semCommonColl, targetModeId);
        } catch (e) {
        }
      }
    }
    getFallbackFloat(tokenName, effScale) {
      if (effScale === "1k" && tokenName in COMP_COMMON_1K_FALLBACKS) {
        return COMP_COMMON_1K_FALLBACKS[tokenName];
      }
      const spec = TOKEN_REGISTRY[tokenName];
      if (!spec) return 0;
      if (effScale === "1k" && typeof spec.val1k === "number") {
        return spec.val1k;
      }
      return typeof spec.val4k === "number" ? spec.val4k : 0;
    }
    getFallbackColor(tokenName) {
      var _a;
      const spec = TOKEN_REGISTRY[tokenName];
      if (spec && spec.val4k && typeof spec.val4k === "object" && "r" in spec.val4k) {
        return {
          r: spec.val4k.r,
          g: spec.val4k.g,
          b: spec.val4k.b,
          a: (_a = spec.val4k.a) != null ? _a : 1
        };
      }
      return { r: 1, g: 1, b: 1, a: 1 };
    }
    resolveColorVariable(v, depth = 0) {
      if (depth > 15) return null;
      const modeId = this.collDefaultModeById.get(v.variableCollectionId) || Object.keys(v.valuesByMode)[0];
      const val = modeId ? v.valuesByMode[modeId] : void 0;
      if (!val || typeof val !== "object") return null;
      if (val.type === "VARIABLE_ALIAS") {
        const target = this.localById.get(val.id);
        return target ? this.resolveColorVariable(target, depth + 1) : null;
      }
      if (val.color && val.color.type === "VARIABLE_ALIAS") {
        const target = this.localById.get(val.color.id);
        const base = target ? this.resolveColorVariable(target, depth + 1) : null;
        if (!base) return null;
        const rawOp = typeof val.opacity === "number" ? val.opacity : 1;
        const factor = rawOp > 1 ? rawOp / 100 : rawOp;
        return { r: base.r, g: base.g, b: base.b, a: Math.round(base.a * factor * 1e3) / 1e3 };
      }
      if ("r" in val && "g" in val && "b" in val) {
        return {
          r: val.r,
          g: val.g,
          b: val.b,
          a: typeof val.a === "number" ? val.a : 1
        };
      }
      return null;
    }
    async getResolvedColorCss(tokenName) {
      const v = await this.resolve(tokenName);
      const c = (v ? this.resolveColorVariable(v) : null) || this.getFallbackColor(tokenName);
      const r = Math.round(c.r * 255);
      const g = Math.round(c.g * 255);
      const b = Math.round(c.b * 255);
      const a = Math.round(c.a * 1e3) / 1e3;
      return `rgba(${r}, ${g}, ${b}, ${a})`;
    }
    async makeSolidPaint(tokenName, opacityOverride) {
      const fb = this.getFallbackColor(tokenName);
      const v = await this.resolve(tokenName);
      const basePaint = {
        type: "SOLID",
        color: { r: fb.r, g: fb.g, b: fb.b },
        opacity: opacityOverride !== void 0 ? opacityOverride : fb.a
      };
      if (!v) return basePaint;
      const cleanPaint = {
        type: "SOLID",
        color: { r: fb.r, g: fb.g, b: fb.b },
        opacity: opacityOverride !== void 0 ? opacityOverride : 1
      };
      return figma.variables.setBoundVariableForPaint(cleanPaint, "color", v);
    }
    async makeLinearGradientPaint(startTokenName, endTokenName, gradientTransform, opacity = 1) {
      const fbStart = this.getFallbackColor(startTokenName);
      const fbEnd = this.getFallbackColor(endTokenName);
      const [vStart, vEnd] = await Promise.all([
        this.resolve(startTokenName),
        this.resolve(endTokenName)
      ]);
      const stop0 = vStart ? {
        position: 0,
        color: { r: fbStart.r, g: fbStart.g, b: fbStart.b, a: fbStart.a },
        boundVariables: { color: { type: "VARIABLE_ALIAS", id: vStart.id } }
      } : {
        position: 0,
        color: { r: fbStart.r, g: fbStart.g, b: fbStart.b, a: fbStart.a }
      };
      const stop1 = vEnd ? {
        position: 1,
        color: { r: fbEnd.r, g: fbEnd.g, b: fbEnd.b, a: fbEnd.a },
        boundVariables: { color: { type: "VARIABLE_ALIAS", id: vEnd.id } }
      } : {
        position: 1,
        color: { r: fbEnd.r, g: fbEnd.g, b: fbEnd.b, a: fbEnd.a }
      };
      return {
        type: "GRADIENT_LINEAR",
        opacity,
        gradientTransform,
        gradientStops: [stop0, stop1]
      };
    }
    async makeVerticalGradientPaint(topTokenName, bottomTokenName) {
      return this.makeLinearGradientPaint(
        topTokenName,
        bottomTokenName,
        [
          [0, 1, 0],
          [-1, 0, 1]
        ],
        1
      );
    }
    async makeHorizontalGradientPaint(rightTokenName, leftTokenName) {
      return this.makeLinearGradientPaint(
        rightTokenName,
        leftTokenName,
        [
          [-1, 0, 1],
          [0, -1, 1]
        ],
        1
      );
    }
    async makeDiagonalGradientPaint(startTokenName, endTokenName, opacity = 1) {
      return this.makeLinearGradientPaint(
        startTokenName,
        endTokenName,
        [
          [0.5005945, 0.5005945, -5945e-7],
          [-0.4921728, 0.4921728, 0.4994155]
        ],
        opacity
      );
    }
    async makeCenterHighlightGradientPaint(edgeTokenName, centerTokenName) {
      const fbEdge = this.getFallbackColor(edgeTokenName);
      const fbCenter = this.getFallbackColor(centerTokenName);
      const [vEdge, vCenter] = await Promise.all([
        this.resolve(edgeTokenName),
        this.resolve(centerTokenName)
      ]);
      const makeStop = (position, fb, v) => v ? {
        position,
        color: { r: fb.r, g: fb.g, b: fb.b, a: fb.a },
        boundVariables: { color: { type: "VARIABLE_ALIAS", id: v.id } }
      } : {
        position,
        color: { r: fb.r, g: fb.g, b: fb.b, a: fb.a }
      };
      return {
        type: "GRADIENT_LINEAR",
        opacity: 1,
        gradientTransform: [
          [1, 0, 0],
          [0, 1, 0]
        ],
        gradientStops: [
          makeStop(0, fbEdge, vEdge),
          makeStop(0.5, fbCenter, vCenter),
          makeStop(1, fbEdge, vEdge)
        ]
      };
    }
    async bindField(node, field, tokenName) {
      const v = await this.resolve(tokenName);
      if (!v) return;
      try {
        node.setBoundVariable(field, v);
      } catch (e) {
      }
    }
    async bindTextStyleProps(textNode, sizeToken, weightToken, familyToken = "font/family/base") {
      const [vFam, vSize, vWeight] = await Promise.all([
        this.resolve(familyToken),
        this.resolve(sizeToken),
        this.resolve(weightToken)
      ]);
      try {
        if (vFam) textNode.setBoundVariable("fontFamily", vFam);
      } catch (e) {
      }
      try {
        if (vSize) textNode.setBoundVariable("fontSize", vSize);
      } catch (e) {
      }
      try {
        if (vWeight) textNode.setBoundVariable("fontWeight", vWeight);
      } catch (e) {
      }
    }
  };

  // src/code.ts
  var CUSTOM_PRESETS_KEY = "bigscreen_chart_custom_presets";
  figma.showUI(__html__, { width: 920, height: 640, themeColors: true });
  function findChartRoot(node) {
    let cur = node;
    while (cur && cur.type !== "PAGE" && cur.type !== "DOCUMENT") {
      if (cur.type === "FRAME" && cur.getPluginData(PLUGIN_DATA_KEY)) {
        return cur;
      }
      cur = cur.parent;
    }
    return null;
  }
  function inspectSelection() {
    const sel = figma.currentPage.selection;
    if (sel.length === 0) {
      return {
        hasSelection: false,
        isPluginChart: false,
        nodeId: null,
        nodeName: null,
        nodeWidth: null,
        nodeHeight: null,
        config: null
      };
    }
    const first = sel[0];
    const chartRoot = findChartRoot(first);
    if (chartRoot) {
      let parsed = null;
      try {
        const raw = chartRoot.getPluginData(PLUGIN_DATA_KEY);
        if (raw) parsed = normalizeConfig(JSON.parse(raw));
      } catch (e) {
      }
      return {
        hasSelection: true,
        isPluginChart: Boolean(parsed),
        nodeId: chartRoot.id,
        nodeName: chartRoot.name,
        nodeWidth: Math.round(chartRoot.width),
        nodeHeight: Math.round(chartRoot.height),
        config: parsed
      };
    }
    return {
      hasSelection: true,
      isPluginChart: false,
      nodeId: first.id,
      nodeName: first.name,
      nodeWidth: "width" in first ? Math.round(first.width) : null,
      nodeHeight: "height" in first ? Math.round(first.height) : null,
      config: null
    };
  }
  async function loadCustomPresets() {
    try {
      const raw = await figma.clientStorage.getAsync(CUSTOM_PRESETS_KEY);
      if (Array.isArray(raw)) return raw;
    } catch (e) {
    }
    return [];
  }
  async function saveCustomPresets(list) {
    await figma.clientStorage.setAsync(CUSTOM_PRESETS_KEY, list);
  }
  async function collectLiveColors(resolver) {
    return {
      tooltipBg: await resolver.getResolvedColorCss("tooltip/background")
    };
  }
  async function postInitPayload() {
    const resolver = new TokenResolver();
    await resolver.init("4k", true);
    const customPresets = await loadCustomPresets();
    const liveColors = await collectLiveColors(resolver);
    figma.ui.postMessage({
      type: "init-data",
      tokenStats: resolver.getStats(),
      liveColors,
      defaultConfig: DEFAULT_CHART_CONFIG,
      customPresets,
      selection: inspectSelection()
    });
  }
  figma.on("selectionchange", async () => {
    const resolver = new TokenResolver();
    await resolver.init("4k", true);
    figma.ui.postMessage({
      type: "selection-changed",
      liveColors: await collectLiveColors(resolver),
      selection: inspectSelection()
    });
  });
  figma.ui.onmessage = async (msg) => {
    try {
      if (msg.type === "init") {
        await postInitPayload();
        return;
      }
      if (msg.type === "get-selection") {
        figma.ui.postMessage({
          type: "selection-changed",
          selection: inspectSelection()
        });
        return;
      }
      if (msg.type === "create-chart") {
        const cfg = msg.config;
        const resolver = new TokenResolver();
        const created = await renderChart(cfg, resolver, null);
        figma.currentPage.selection = [created];
        figma.viewport.scrollAndZoomIntoView([created]);
        figma.ui.postMessage({
          type: "render-success",
          action: "create",
          tokenStats: resolver.getStats(),
          liveColors: await collectLiveColors(resolver),
          selection: inspectSelection()
        });
        figma.notify("\u5DF2\u751F\u6210\u56FE\u8868\u5E76\u7ED1\u5B9A\u89C4\u8303\u53D8\u91CF");
        return;
      }
      if (msg.type === "update-chart" || msg.type === "redraw-selected-size") {
        const cfg = msg.config;
        const targetId = msg.nodeId;
        let existing = null;
        if (targetId) {
          const found = await figma.getNodeByIdAsync(targetId);
          if (found && found.type === "FRAME") existing = found;
        }
        if (!existing) {
          const sel = inspectSelection();
          if (sel.isPluginChart && sel.nodeId) {
            const found = await figma.getNodeByIdAsync(sel.nodeId);
            if (found && found.type === "FRAME") existing = found;
          }
        }
        if (!existing) {
          figma.ui.postMessage({
            type: "error",
            message: "\u672A\u9009\u4E2D\u53EF\u66F4\u65B0\u7684\u63D2\u4EF6\u56FE\u8868\uFF0C\u8BF7\u5148\u9009\u4E2D\u753B\u5E03\u4E0A\u7684\u63D2\u4EF6\u56FE\u8868"
          });
          return;
        }
        if (msg.type === "redraw-selected-size") {
          cfg.width = Math.max(180, Math.round(existing.width));
          cfg.height = Math.max(120, Math.round(existing.height));
        }
        const resolver = new TokenResolver();
        const updated = await renderChart(cfg, resolver, existing);
        figma.currentPage.selection = [updated];
        figma.ui.postMessage({
          type: "render-success",
          action: "update",
          tokenStats: resolver.getStats(),
          liveColors: await collectLiveColors(resolver),
          selection: inspectSelection()
        });
        figma.notify("\u5DF2\u6309\u65B0\u914D\u7F6E/\u5C3A\u5BF8\u91CD\u65B0\u5BF9\u9F50\u91CD\u7ED8\u56FE\u8868");
        return;
      }
      if (msg.type === "save-preset") {
        const preset = msg.preset;
        const list = await loadCustomPresets();
        const idx = list.findIndex((p) => p.id === preset.id);
        if (idx >= 0) list[idx] = preset;
        else list.unshift(preset);
        await saveCustomPresets(list);
        figma.ui.postMessage({ type: "presets-updated", customPresets: list });
        figma.notify(`\u5DF2\u4FDD\u5B58\u9884\u8BBE\u300C${preset.name}\u300D`);
        return;
      }
      if (msg.type === "delete-preset") {
        const id = msg.id;
        const list = (await loadCustomPresets()).filter((p) => p.id !== id);
        await saveCustomPresets(list);
        figma.ui.postMessage({ type: "presets-updated", customPresets: list });
        figma.notify("\u5DF2\u5220\u9664\u81EA\u5B9A\u4E49\u9884\u8BBE");
        return;
      }
      if (msg.type === "import-presets") {
        const incoming = msg.presets;
        if (!Array.isArray(incoming)) throw new Error("\u9884\u8BBE\u683C\u5F0F\u9519\u8BEF");
        const cur = await loadCustomPresets();
        const merged = [...incoming, ...cur.filter((c) => !incoming.some((i) => i.id === c.id))];
        await saveCustomPresets(merged);
        figma.ui.postMessage({ type: "presets-updated", customPresets: merged });
        figma.notify(`\u5DF2\u5BFC\u5165 ${incoming.length} \u5957\u9884\u8BBE`);
        return;
      }
    } catch (err) {
      figma.ui.postMessage({
        type: "error",
        message: (err == null ? void 0 : err.message) || String(err)
      });
    }
  };
})();
