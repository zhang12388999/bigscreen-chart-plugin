import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import esbuild from "esbuild";

// Bundle geometry, presets, and tokenRegistry in memory for pure Node verification
const result = await esbuild.build({
  stdin: {
    contents: `
      export * from "./src/geometry.ts";
      export * from "./src/presets.ts";
      export * from "./src/tokenRegistry.ts";
    `,
    resolveDir: process.cwd(),
    loader: "ts"
  },
  bundle: true,
  write: false,
  format: "esm",
  platform: "node"
});

const code = result.outputFiles[0].text;
const mod = await import(`data:text/javascript;base64,${Buffer.from(code).toString("base64")}`);

// 1. Nice scale tests
const s1 = mod.computeNiceScale(0, 29, 4, true);
assert.equal(s1.min, 0);
assert.ok(s1.max >= 29 && s1.ticks.length === 5);

for (const n of [1, 2, 4, 5, 7, 12]) {
  const sn = mod.computeNiceScale(0, 29, n, true);
  assert.equal(sn.ticks.length, n + 1, `Expected exact ${n + 1} ticks for intervals=${n}`);
  assert.ok(sn.max >= 29, `Expected max >= 29 for intervals=${n}`);
}

const sManual = mod.computeNiceScale(10, 50, 4, false);
assert.deepEqual(sManual.ticks, [10, 20, 30, 40, 50]);

// 2. Plot area, boundaryGapSize, bar slot & clamping Catmull-Rom Bezier path test
const presetCfg = mod.DEFAULT_CHART_CONFIG;
const plot = mod.computePlotArea(presetCfg, s1, null, "4k");
assert.ok(plot.width > 200 && plot.height > 150, "Plot area should have valid positive dimensions");

// Verify DEFAULT_CHART_CONFIG defaults
assert.equal(presetCfg.xAxis.boundaryGap, true, "DEFAULT_CHART_CONFIG should enable boundaryGap");
assert.ok(presetCfg.xAxis.boundaryGapSize > 0, "DEFAULT_CHART_CONFIG should have boundaryGapSize > 0");
assert.equal(presetCfg.lineStyle.areaOpacity, "25", "DEFAULT_CHART_CONFIG should default areaOpacity to 25");
assert.ok(presetCfg.legend.lineLength > 0 && presetCfg.legend.lineThickness > 0);
assert.ok(presetCfg.legend.squareWidth > 0 && presetCfg.legend.squareHeight > 0);
assert.ok(presetCfg.legend.dotSize > 0);
assert.equal(presetCfg.legend.swatchRadius, 0, "DEFAULT_CHART_CONFIG should default swatchRadius to 0");
assert.ok([4, 8, 12, 16, 24].includes(presetCfg.legend.axisGap), "DEFAULT_CHART_CONFIG axisGap should be preset value");
assert.equal(presetCfg.tooltip.radius, 0, "DEFAULT_CHART_CONFIG should default tooltip radius to 0");

// Verify hexToRgb and 7th+ series customColor normalization
const rgbTest = mod.hexToRgb("#FF6B9D");
assert.ok(Math.abs(rgbTest.r - 1) < 1e-4);
assert.ok(Math.abs(rgbTest.g - 107 / 255) < 1e-4);
assert.ok(Math.abs(rgbTest.b - 157 / 255) < 1e-4);
const eightSeries = Array.from({ length: 8 }, (_, idx) => ({
  id: `s${idx + 1}`,
  name: `系列${idx + 1}`,
  values: [10, 20],
  color: "blue",
  yAxis: "left",
  dashed: false
}));
const norm8 = mod.normalizeConfig({ series: eightSeries });
assert.equal(norm8.series.length, 8);
for (let i = 0; i < 6; i++) {
  assert.equal(norm8.series[i].customColor, undefined, `Series ${i + 1} should remain variable-bound`);
}
for (let i = 6; i < 8; i++) {
  assert.match(norm8.series[i].customColor || "", /^#[0-9A-F]{6}$/, `Series ${i + 1} should receive hex customColor`);
}

// Verify pie defaults and slice geometry
assert.equal(mod.DEFAULT_CHART_CONFIG.pieStyle.innerRadius, 0.85, "Default pie innerRadius should be 0.85");
assert.equal(mod.DEFAULT_CHART_CONFIG.pieStyle.sliceGap, 3.6, "Default pie sliceGap should be 3.6°");
assert.equal(mod.DEFAULT_CHART_CONFIG.pieStyle.startAngle, -90, "Default pie startAngle should be -90°");
assert.equal(mod.DEFAULT_CHART_CONFIG.pieStyle.showBg, true, "Default pie showBg should be true");
assert.equal(mod.DEFAULT_CHART_CONFIG.pieStyle.bgStyle, "base", "Default pie bgStyle should be base");
assert.equal(mod.DEFAULT_CHART_CONFIG.pieStyle.showCenterText, false, "Default pie showCenterText should be false");
assert.equal(mod.DEFAULT_CHART_CONFIG.pieStyle.showLegend, true, "Default pie showLegend should be true");
assert.equal(mod.DEFAULT_CHART_CONFIG.pieStyle.legendType, "base", "Default pie legendType should be base");
assert.equal(mod.DEFAULT_CHART_CONFIG.pieStyle.legendContentMode, "percent", "Default pie legendContentMode should be percent");
assert.equal(mod.DEFAULT_CHART_CONFIG.pieStyle.legendGap, 24, "Default pie legendGap should be 24");
assert.equal(mod.DEFAULT_CHART_CONFIG.pieStyle.legendItemGap, 8, "Default pie legendItemGap should be 8");
assert.equal(mod.DEFAULT_CHART_CONFIG.pieStyle.legendBarWidth, 24, "Default pie legendBarWidth should be 24");
assert.equal(mod.DEFAULT_CHART_CONFIG.pieStyle.legendBarPadding, 8, "Default pie legendBarPadding should be 8");
assert.equal(mod.DEFAULT_CHART_CONFIG.pieStyle.legendDotStyle, "double", "Default pie legendDotStyle should be double");
const normPie = mod.normalizeConfig({ chartType: "pie" });
assert.deepEqual(normPie.pieStyle, mod.DEFAULT_CHART_CONFIG.pieStyle, "normalizeConfig preserves pieStyle defaults");
const normPieHigh = mod.normalizeConfig({
  chartType: "pie",
  pieStyle: { bgStyle: "high", showLegend: false, legendType: "bar", legendContentMode: "value", legendGap: 16, legendItemGap: 12, legendUnit: "台", legendBarWidth: 36, legendBarPadding: 12, legendDotStyle: "solid" }
});
assert.equal(normPieHigh.pieStyle.bgStyle, "high", "normalizeConfig preserves pie bgStyle high");
assert.equal(normPieHigh.pieStyle.showLegend, false);
assert.equal(normPieHigh.pieStyle.legendType, "bar");
assert.equal(normPieHigh.pieStyle.legendContentMode, "value");
assert.equal(normPieHigh.pieStyle.legendGap, 16);
assert.equal(normPieHigh.pieStyle.legendItemGap, 12);
assert.equal(normPieHigh.pieStyle.legendUnit, "台");
assert.equal(normPieHigh.pieStyle.legendBarWidth, 36);
assert.equal(normPieHigh.pieStyle.legendBarPadding, 12);
assert.equal(normPieHigh.pieStyle.legendDotStyle, "solid");
const normPieLegacy = mod.normalizeConfig({
  chartType: "pie",
  pieStyle: { legendContentNum: 3 }
});
assert.equal(normPieLegacy.pieStyle.legendContentMode, "value-percent", "Legacy legendContentNum=3 migrates to value-percent");

// Verify progress ranking list config defaults & normalization
assert.equal(mod.DEFAULT_CHART_CONFIG.progressStyle.layout, "vertical", "Default progress layout should be vertical");
assert.equal(mod.DEFAULT_CHART_CONFIG.progressStyle.showRank, true, "Default progress showRank should be true");
assert.equal(mod.DEFAULT_CHART_CONFIG.progressStyle.showTipCursor, true, "Default progress showTipCursor should be true");
assert.equal(mod.DEFAULT_CHART_CONFIG.progressStyle.cursorStyle, "rect", "Default progress cursorStyle should be rect");
assert.equal(mod.DEFAULT_CHART_CONFIG.progressStyle.valueMode, "percent", "Default progress valueMode should be percent");
const normProg = mod.normalizeConfig({
  chartType: "progress",
  progressStyle: { layout: "horizontal", showRank: false, maxMode: "auto", cursorStyle: "circle", valueMode: "raw" }
});
assert.equal(normProg.chartType, "progress");
assert.equal(normProg.progressStyle.layout, "horizontal");
assert.equal(normProg.progressStyle.showRank, false);
assert.equal(normProg.progressStyle.maxMode, "auto");
assert.equal(normProg.progressStyle.cursorStyle, "circle");
assert.equal(normProg.progressStyle.valueMode, "raw");
const normProg1k = mod.normalizeConfig({ chartType: "progress", scaleMode: "1k" });
assert.equal(normProg1k.progressStyle.barHeight, 6);
assert.equal(normProg1k.progressStyle.rowGap, 8);

// Verify table (list) config defaults & normalization
const defTbl = mod.DEFAULT_CHART_CONFIG.tableStyle;
assert.equal(defTbl.showHeader, true, "Default table showHeader should be true");
assert.equal(defTbl.columnGap, true, "Default table columnGap should be true");
assert.equal(defTbl.zebraMode, "all", "Default table zebraMode should be all");
assert.equal(defTbl.rowGap, 12, "Default table rowGap should be 12");
assert.equal(defTbl.headerHeight, 72, "Default table headerHeight should be 72");
assert.equal(defTbl.rowHeight, 88, "Default table rowHeight should be 88");
assert.equal(defTbl.columns.length, 4, "Default table should have 4 columns");
assert.equal(defTbl.columns[0].widthMode, "fixed", "Default first column should be fixed width");
for (let ci = 1; ci < defTbl.columns.length; ci++) {
  assert.equal(defTbl.columns[ci].widthMode, "fill", `Default column ${ci + 1} should be fill container`);
}
assert.deepEqual(defTbl.columns.map(c => c.type), ["alarm", "single", "dual", "date"]);
const normTbl = mod.normalizeConfig({
  chartType: "table",
  tableStyle: {
    showHeader: false,
    columnGap: false,
    zebraMode: "even",
    rowGap: 12,
    headerHeight: 64,
    rowHeight: 96,
    columns: [
      { id: "c1", title: "告警", type: "alarm", widthMode: "hug", width: 150 },
      { id: "c2", title: "自定义宽", type: "single", widthMode: "fixed", width: 260 },
      { id: "c3", title: "双值", type: "dual", widthMode: "fill", width: 200 },
      { id: "c4", title: "日期", type: "date", widthMode: "hug", width: 200 }
    ],
    rows: [["error", "内容", "10 | 20"]]
  }
});
assert.equal(normTbl.chartType, "table");
assert.equal(normTbl.tableStyle.showHeader, false);
assert.equal(normTbl.tableStyle.columnGap, false);
assert.equal(normTbl.tableStyle.zebraMode, "even");
assert.equal(normTbl.tableStyle.rowGap, 12);
assert.equal(normTbl.tableStyle.headerHeight, 64);
assert.equal(normTbl.tableStyle.rowHeight, 96);
assert.equal(normTbl.tableStyle.columns[0].widthMode, "hug");
assert.equal(normTbl.tableStyle.columns[1].widthMode, "fixed");
assert.equal(normTbl.tableStyle.columns[1].width, 260);
assert.equal(normTbl.tableStyle.columns[3].widthMode, "hug");
assert.equal(normTbl.tableStyle.rows[0].length, 4, "Row cells should normalize to column count");

const slices3 = mod.computePieSlices([40, 30, 30], -90, 3.6);
assert.equal(slices3.length, 3, "3 positive values produce 3 pie slices");
const pctSum3 = slices3.reduce((s, item) => s + item.percent, 0);
assert.ok(Math.abs(pctSum3 - 100) < 1e-6, "Pie slice percents sum to 100");
const sweepSum3 = slices3.reduce((s, item) => s + (item.endingAngle - item.startingAngle), 0);
const expectedGapRad3 = 3 * (3.6 * Math.PI / 180);
assert.ok(Math.abs(sweepSum3 + expectedGapRad3 - Math.PI * 2) < 1e-6, "3-slice sweep + 3 gaps equals 2*PI");

const slices1 = mod.computePieSlices([50], -90, 3.6);
assert.equal(slices1.length, 1, "Single positive value produces 1 pie slice");
assert.equal(slices1[0].percent, 100, "Single slice percent is 100");
assert.ok(Math.abs((slices1[0].endingAngle - slices1[0].startingAngle) - Math.PI * 2) < 1e-6, "Single slice spans full 2*PI without gap");

const slices8 = mod.computePieSlices([10, 20, 30, 15, 25, 12, 8, 18], -90, 3.6);
assert.equal(slices8.length, 8, "8 positive values produce 8 pie slices");
for (const sl of slices8) {
  assert.ok(sl.endingAngle > sl.startingAngle, `Slice ${sl.seriesIndex} should have positive sweep`);
}

// Verify computePlotArea reflects legend.axisGap accurately & prevents overlap with top Y tick
const cfgGap4 = mod.cloneConfig(presetCfg);
cfgGap4.legend.axisGap = 4;
const cfgGap24 = mod.cloneConfig(presetCfg);
cfgGap24.legend.axisGap = 24;
const plotGap4 = mod.computePlotArea(cfgGap4, s1, null, "4k");
const plotGap24 = mod.computePlotArea(cfgGap24, s1, null, "4k");
assert.equal(plotGap24.top - plotGap4.top, 20, "plot.top should shift by exact axisGap delta");
const topRowH4k = Math.ceil(24 * 1.15);
const halfTick4k = Math.ceil(topRowH4k / 2);
assert.ok(plotGap4.top - halfTick4k - 4 - topRowH4k >= 12, "Even at axisGap=4, legend must not overlap top Y tick label");

// Verify exact custom boundaryGapSize edges & bar slot safety
const catCount = 7;
const firstX = mod.getCategoryX(0, catCount, plot, true, 48);
const lastX = mod.getCategoryX(catCount - 1, catCount, plot, true, 48);
assert.ok(Math.abs(firstX - (plot.left + 48)) < 1e-6, "First X should equal plot.left + 48");
assert.ok(Math.abs(lastX - (plot.right - 48)) < 1e-6, "Last X should equal plot.right - 48");

const barSlot = mod.getBarSlotWidth(catCount, plot, 48);
assert.ok(firstX - barSlot / 2 >= plot.left - 1e-6, "First bar slot must not overflow plot.left");
assert.ok(lastX + barSlot / 2 <= plot.right + 1e-6, "Last bar slot must not overflow plot.right");

// Verify normalizeConfig upgrades legacy config cleanly
const legacyUpgraded = mod.normalizeConfig({ scaleMode: "1k", xAxis: { categories: ["A", "B"], showAxisLine: true, showScaleLine: false, showGrid: false, boundaryGap: false } });
assert.equal(legacyUpgraded.xAxis.boundaryGapSize, 24);
assert.equal(legacyUpgraded.lineStyle.areaOpacity, "25");
assert.equal(legacyUpgraded.legend.lineLength, 14);
assert.equal(legacyUpgraded.legend.squareWidth, 10);
assert.equal(legacyUpgraded.legend.swatchRadius, 0);
assert.equal(legacyUpgraded.legend.axisGap, 8);
assert.equal(legacyUpgraded.tooltip.radius, 0);

const pts = [
  { x: plot.left, y: plot.bottom },
  { x: plot.left + 100, y: plot.top },
  { x: plot.left + 200, y: plot.bottom }
];
const segs = mod.catmullRomToCubicSegments(pts, plot.top, plot.bottom);
assert.equal(segs.length, 2);
for (const seg of segs) {
  assert.ok(seg.cp1.y >= plot.top && seg.cp1.y <= plot.bottom, "cp1 clamped within plot Y bounds");
  assert.ok(seg.cp2.y >= plot.top && seg.cp2.y <= plot.bottom, "cp2 clamped within plot Y bounds");
}
const lineD = mod.buildVectorPathData(pts, true, plot.top, plot.bottom);
assert.ok(lineD.startsWith("M ") && lineD.includes(" C "));

// 3. CSV / TSV parser test
const tsvParsed = mod.parseTabularData("月份\t电耗\t水耗\n1月\t42\t28\n2月\t50\t31");
assert.deepEqual(tsvParsed.categories, ["1月", "2月"]);
assert.equal(tsvParsed.series.length, 2);
assert.equal(tsvParsed.series[0].name, "电耗");
assert.deepEqual(tsvParsed.series[0].values, [42, 50]);

const colonParsed = mod.parseTabularData("供温: 41, 42, 43\n回温: 31, 32, 33");
assert.equal(colonParsed.series.length, 2);
assert.deepEqual(colonParsed.series[1].values, [31, 32, 33]);

// 3b. Horizontal bar & stacked-bar geometry & config checks
assert.equal(mod.DEFAULT_CHART_CONFIG.barStyle.orientation, "vertical", "Default barStyle.orientation should be vertical");
const normBarHoriz = mod.normalizeConfig({ chartType: "bar", barStyle: { orientation: "horizontal" } });
assert.equal(normBarHoriz.barStyle.orientation, "horizontal");
assert.equal(mod.isHorizontalBarMode(normBarHoriz), true);
const normStackedHoriz = mod.normalizeConfig({ chartType: "stacked-bar", barStyle: { orientation: "horizontal" } });
assert.equal(mod.isHorizontalBarMode(normStackedHoriz), true);
assert.equal(mod.isHorizontalBarMode(mod.normalizeConfig({ chartType: "line", barStyle: { orientation: "horizontal" } })), false);

const normLegacyArea = mod.normalizeConfig({ chartType: "area" });
assert.equal(normLegacyArea.chartType, "line");
assert.equal(normLegacyArea.lineStyle.areaFill, true);
const normLineArea = mod.normalizeConfig({ chartType: "line", lineStyle: { areaFill: true } });
assert.equal(normLineArea.chartType, "line");
assert.equal(normLineArea.lineStyle.areaFill, true);

const horizExt = mod.getDataExtent(normBarHoriz, "left");
const horizScale = mod.computeNiceScale(horizExt.min, horizExt.max, normBarHoriz.yAxis.tickCount, true);
const horizPlot = mod.computePlotArea(normBarHoriz, horizScale, null, "4k");
assert.ok(horizPlot.width > 80 && horizPlot.height > 60, "Horizontal bar plot dimensions should be positive");
const padY = mod.resolveBoundaryPadY(normBarHoriz, horizPlot, normBarHoriz.xAxis.categories.length);
const cy0 = mod.getCategoryY(0, normBarHoriz.xAxis.categories.length, horizPlot, true, padY);
const cyLast = mod.getCategoryY(normBarHoriz.xAxis.categories.length - 1, normBarHoriz.xAxis.categories.length, horizPlot, true, padY);
assert.ok(cy0 >= horizPlot.top && cyLast <= horizPlot.bottom && cyLast > cy0, "Category Y centers should increase top-to-bottom within plot bounds");
const slotH = mod.getBarSlotHeight(normBarHoriz.xAxis.categories.length, horizPlot, padY);
assert.ok(slotH > 0, "Bar slot height should be positive");
const vxMin = mod.valueToX(horizScale.min, horizScale, horizPlot);
const vxMax = mod.valueToX(horizScale.max, horizScale, horizPlot);
assert.ok(Math.abs(vxMin - horizPlot.left) < 1e-6 && Math.abs(vxMax - horizPlot.right) < 1e-6, "valueToX maps [min, max] to [plot.left, plot.right]");

// 4. Token registry integrity check
const requiredTokens = [
  "data/blue/100",
  "data/blue/50",
  "data/blue/25",
  "data/blue/0",
  "chart/axis/primary/color",
  "chart/axis/secondary/color",
  "chart/axis/text/color",
  "chart/axis/border/width",
  "chart/grid/border/width",
  "chart/line/width",
  "tooltip/background",
  "chart/tooltip/radius",
  "font/size/xs",
  "font/weight/normal",
  "spacing/gap/base",
  "surface/fill/50",
  "surface/fill/35",
  "surface/fill/100",
  "surface/divider/color",
  "status/info/color",
  "status/info/border/color",
  "status/info/background",
  "status/warning/color",
  "status/warning/border/color",
  "status/warning/background",
  "status/error/color",
  "status/error/border/color",
  "status/error/background"
];
for (const tok of requiredTokens) {
  assert.ok(mod.TOKEN_REGISTRY[tok], `Missing token in registry: ${tok}`);
  assert.ok(mod.TOKEN_REGISTRY[tok].key, `Missing key on token: ${tok}`);
}

// 5. Build artifacts & manifest check
const manifest = JSON.parse(fs.readFileSync(path.resolve("manifest.json"), "utf-8"));
assert.ok(fs.existsSync(path.resolve(manifest.main)), "dist/code.js missing");
assert.ok(fs.existsSync(path.resolve(manifest.ui)), "dist/ui.html missing");
assert.ok(fs.statSync(path.resolve(manifest.main)).size > 5000, "dist/code.js unexpectedly small");
assert.ok(fs.statSync(path.resolve(manifest.ui)).size > 5000, "dist/ui.html unexpectedly small");

console.log("ALL VERIFICATIONS PASSED:", {
  registryTokens: Object.keys(mod.TOKEN_REGISTRY).length,
  customExtraHexCount: mod.EXTRA_CUSTOM_HEX.length,
  codeBytes: fs.statSync(path.resolve(manifest.main)).size,
  uiBytes: fs.statSync(path.resolve(manifest.ui)).size
});
