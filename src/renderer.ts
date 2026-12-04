import {
  buildAreaPathData,
  buildVectorPathData,
  computeNiceScale,
  computePieSlices,
  computePlotArea,
  formatTickNumber,
  getBarSlotHeight,
  getBarSlotWidth,
  getCategoryX,
  getCategoryY,
  getDataExtent,
  isHorizontalBarMode,
  NiceScaleResult,
  Point2D,
  resolveBoundaryPad,
  resolveBoundaryPadY,
  valueToX,
  valueToY
} from "./geometry";
import { EXTRA_CUSTOM_HEX, hexToRgb, normalizeConfig, SERIES_PALETTE } from "./presets";
import { TokenResolver } from "./tokens";
import { ChartConfig, SeriesConfig } from "./types";

export const PLUGIN_DATA_KEY = "bigscreen_chart_config";

function isCustomSeries(s: SeriesConfig, idx: number): boolean {
  return Boolean(s.customColor) || idx >= 6;
}

function getCustomSeriesHex(s: SeriesConfig, idx: number): string {
  if (s.customColor) return s.customColor;
  return EXTRA_CUSTOM_HEX[Math.max(0, idx - 6) % EXTRA_CUSTOM_HEX.length];
}

function makeRawSolidPaint(hex: string, opacity = 1): SolidPaint {
  const rgb = hexToRgb(hex);
  return {
    type: "SOLID",
    color: rgb,
    opacity
  };
}

function makeRawVerticalGradientPaint(hex: string, topAlpha: number, bottomAlpha: number): GradientPaint {
  const rgb = hexToRgb(hex);
  return {
    type: "GRADIENT_LINEAR",
    gradientTransform: [
      [0, 1, 0],
      [-1, 0, 1]
    ],
    gradientStops: [
      { position: 0, color: { ...rgb, a: topAlpha } },
      { position: 1, color: { ...rgb, a: bottomAlpha } }
    ]
  };
}

function makeRawHorizontalGradientPaint(hex: string, rightAlpha: number, leftAlpha: number): GradientPaint {
  const rgb = hexToRgb(hex);
  return {
    type: "GRADIENT_LINEAR",
    gradientTransform: [
      [-1, 0, 1],
      [0, -1, 1]
    ],
    gradientStops: [
      { position: 0, color: { ...rgb, a: rightAlpha } },
      { position: 1, color: { ...rgb, a: leftAlpha } }
    ]
  };
}

async function makeSeriesSolidPaint(s: SeriesConfig, idx: number, tokens: TokenResolver): Promise<SolidPaint> {
  if (isCustomSeries(s, idx)) {
    return makeRawSolidPaint(getCustomSeriesHex(s, idx), 1);
  }
  const pal = SERIES_PALETTE[s.color] ?? SERIES_PALETTE.blue;
  return tokens.makeSolidPaint(pal.token100);
}

async function makeSeriesTint25Paint(s: SeriesConfig, idx: number, tokens: TokenResolver): Promise<SolidPaint> {
  if (isCustomSeries(s, idx)) {
    return makeRawSolidPaint(getCustomSeriesHex(s, idx), 0.25);
  }
  const pal = SERIES_PALETTE[s.color] ?? SERIES_PALETTE.blue;
  return tokens.makeSolidPaint(pal.token25);
}

async function makeSeriesAreaPaint(
  s: SeriesConfig,
  idx: number,
  topOpacity: "25" | "50",
  tokens: TokenResolver
): Promise<GradientPaint> {
  if (isCustomSeries(s, idx)) {
    const aTop = topOpacity === "50" ? 0.5 : 0.25;
    return makeRawVerticalGradientPaint(getCustomSeriesHex(s, idx), aTop, 0);
  }
  const pal = SERIES_PALETTE[s.color] ?? SERIES_PALETTE.blue;
  const topTok = topOpacity === "50" ? pal.token50 : pal.token25;
  return tokens.makeVerticalGradientPaint(topTok, pal.token0);
}

async function makeSeriesBarPaint(
  s: SeriesConfig,
  idx: number,
  barFill: "gradient" | "solid",
  tokens: TokenResolver,
  orientation: "vertical" | "horizontal" = "vertical"
): Promise<Paint> {
  if (isCustomSeries(s, idx)) {
    const hex = getCustomSeriesHex(s, idx);
    if (barFill !== "gradient") return makeRawSolidPaint(hex, 1);
    return orientation === "horizontal"
      ? makeRawHorizontalGradientPaint(hex, 1, 0.25)
      : makeRawVerticalGradientPaint(hex, 1, 0.25);
  }
  const pal = SERIES_PALETTE[s.color] ?? SERIES_PALETTE.blue;
  if (barFill !== "gradient") return tokens.makeSolidPaint(pal.token100);
  return orientation === "horizontal"
    ? tokens.makeHorizontalGradientPaint(pal.token100, pal.token25)
    : tokens.makeVerticalGradientPaint(pal.token100, pal.token25);
}

interface LoadedFonts {
  regular: FontName;
  medium: FontName;
  bold: FontName;
}

async function loadBestFonts(): Promise<LoadedFonts> {
  const avail = await figma.listAvailableFontsAsync();
  const has = (family: string, style: string) =>
    avail.some(f => f.fontName.family === family && f.fontName.style === style);

  const pick = (familyPref: string[], stylePref: string[]): FontName => {
    for (const fam of familyPref) {
      for (const st of stylePref) {
        if (has(fam, st)) return { family: fam, style: st };
      }
    }
    return avail[0]?.fontName ?? { family: "Inter", style: "Regular" };
  };

  const regular = pick(["OPPO Sans 4.0", "OPlusSans 3.0", "Inter"], ["Regular"]);
  const medium = pick(["OPPO Sans 4.0", "OPlusSans 3.0", "Inter"], ["Medium", "Regular"]);
  const bold = pick(["OPPO Sans 4.0", "Inter"], ["Bold", "Semi Bold", "Medium", "Regular"]);

  const uniq: FontName[] = [];
  const seen = new Set<string>();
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

function collectNeededTokens(cfg: ChartConfig): string[] {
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
    if (!isCustomSeries(s, idx)) {
      const p = SERIES_PALETTE[s.color] ?? SERIES_PALETTE.blue;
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

async function createAxisLabel(
  parent: FrameNode,
  text: string,
  font: FontName,
  fontSize: number,
  colorPaint: SolidPaint,
  tokens: TokenResolver,
  sizeToken: string,
  weightToken: string
): Promise<TextNode> {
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

async function createLineVector(
  parent: FrameNode,
  name: string,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  paint: SolidPaint,
  weightVal: number,
  weightToken: string,
  dashPattern: number[],
  tokens: TokenResolver
): Promise<VectorNode> {
  const v = figma.createVector();
  v.name = name;
  const f = (n: number) => (Math.round(n * 100) / 100).toString();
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

export async function renderChart(
  rawCfg: ChartConfig,
  tokens: TokenResolver,
  existingRoot?: FrameNode | null
): Promise<FrameNode> {
  const cfg: ChartConfig = normalizeConfig(rawCfg);
  await tokens.init(cfg.scaleMode, cfg.bindVariables);
  await tokens.prewarm(collectNeededTokens(cfg));
  const fonts = await loadBestFonts();

  let root: FrameNode;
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

  root.name = cfg.title?.trim() || "大屏图表";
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
    root.setRelaunchData({ edit: "编辑 / 重绘图表" });
    return root;
  }

  if (cfg.chartType === "progress") {
    await renderProgressChart(root, cfg, tokens, fonts, effScale);
    root.setPluginData(PLUGIN_DATA_KEY, JSON.stringify(cfg));
    root.setRelaunchData({ edit: "编辑 / 重绘图表" });
    return root;
  }

  if (cfg.chartType === "table") {
    await renderTableChart(root, cfg, tokens, fonts, effScale);
    root.setPluginData(PLUGIN_DATA_KEY, JSON.stringify(cfg));
    root.setRelaunchData({ edit: "编辑 / 重绘图表" });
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

  let rightScale: NiceScaleResult | null = null;
  if (!isHorizontalBar && cfg.zAxis.enabled && cfg.chartType !== "stacked-bar") {
    const rightExtent = getDataExtent(cfg, "right");
    const hasRightSeries = cfg.series.some(s => s.yAxis === "right");
    rightScale = computeNiceScale(
      cfg.zAxis.autoRange ? (hasRightSeries ? rightExtent.min : 0) : cfg.zAxis.min,
      cfg.zAxis.autoRange ? (hasRightSeries ? rightExtent.max : 100) : cfg.zAxis.max,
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

  // Shared paints
  const axisPrimaryPaint = await tokens.makeSolidPaint("chart/axis/primary/color");
  const axisSecondaryPaint = await tokens.makeSolidPaint("chart/axis/secondary/color");
  const axisTextPaint = await tokens.makeSolidPaint("chart/axis/text/color");
  const textPrimaryPaint = await tokens.makeSolidPaint("text/color");
  const dashArr = effScale === "1k" ? [4, 4] : [6, 6];

  // =========================================================================
  // 1. Grid & Axis Layer
  // =========================================================================
  const gridGroupNodes: SceneNode[] = [];
  const labelGroupNodes: SceneNode[] = [];

  // Horizontal/Vertical grid & axis layers
  const tickCount = leftScale.ticks.length;
  const yLabelGap = effScale === "1k" ? 6 : 12;
  const padOuter = cfg.showCardBg ? (effScale === "1k" ? 16 : 32) : (effScale === "1k" ? 6 : 12);
  let minYLabelX = Infinity;
  let minYLabelTop = Infinity;
  const scaleTickLen = effScale === "1k" ? 4 : 6;
  const xLabelTop = plot.bottom + (!isHorizontalBar && cfg.xAxis.showScaleLine ? scaleTickLen + (effScale === "1k" ? 4 : 6) : (effScale === "1k" ? 6 : 10));
  let maxXLabelBottom = xLabelTop + Math.ceil(labelFontSize * 1.15);

  if (isHorizontalBar) {
    // Bottom numerical axis & vertical grid lines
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

      // Left Y tick label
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

      // Right Z tick label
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

    // Left Y Axis line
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

    // Right Z Axis line (when enabled)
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

    // Vertical X grid lines, scale ticks, & X category labels
    for (let i = 0; i < catCount; i++) {
      const cx = getCategoryX(i, catCount, plot, true, padX);

      if (cfg.xAxis.showGrid) {
        let gx: number | null = null;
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

  // Units (left-aligned with left axis labels / top-right above Z axis)
  const axisGap = Math.max(0, Number.isFinite(cfg.legend.axisGap) ? cfg.legend.axisGap : (effScale === "1k" ? 8 : 16));
  const hasTopLegend = cfg.legend.enabled && cfg.legend.position !== "bottom-center";
  const topGap = hasTopLegend ? axisGap : (effScale === "1k" ? 8 : 16);
  const axisVisualTop = isHorizontalBar
    ? plot.top
    : Math.min(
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

  // =========================================================================
  // 2. Data Series Layer
  // =========================================================================
  const seriesGroupNodes: SceneNode[] = [];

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
        const barNodes: SceneNode[] = [];
        const fillPaint = await makeSeriesBarPaint(s, sIdx, cfg.barStyle.barFill, tokens, "horizontal");

        for (let i = 0; i < catCount; i++) {
          const val = s.values[i] ?? 0;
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
        const barNodes: SceneNode[] = [];

        const fillPaint = await makeSeriesBarPaint(s, sIdx, cfg.barStyle.barFill, tokens, "vertical");

        for (let i = 0; i < catCount; i++) {
          const val = s.values[i] ?? 0;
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

    const posAcc = new Array<number>(catCount).fill(0);
    const negAcc = new Array<number>(catCount).fill(0);
    const posTopIdx = new Array<number>(catCount).fill(-1);
    for (let i = 0; i < catCount; i++) {
      for (let sIdx = cfg.series.length - 1; sIdx >= 0; sIdx--) {
        if ((cfg.series[sIdx].values[i] ?? 0) > 0) {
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
        const barNodes: SceneNode[] = [];

        for (let i = 0; i < catCount; i++) {
          const val = s.values[i] ?? 0;
          if (val === 0) continue;
          const cy = getCategoryY(i, catCount, plot, true, padY);
          const startY = cy - barH / 2;

          let rectX: number;
          let rectW: number;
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
        const lblNodes: SceneNode[] = [];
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
        const barNodes: SceneNode[] = [];

        for (let i = 0; i < catCount; i++) {
          const val = s.values[i] ?? 0;
          if (val === 0) continue;
          const cx = getCategoryX(i, catCount, plot, true, padX);
          const startX = cx - barW / 2;

          let rectY: number;
          let rectH: number;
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
        const lblNodes: SceneNode[] = [];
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
    // LINE or AREA chart
    const isArea = (cfg.chartType as string) === "area" || cfg.lineStyle.areaFill;
    const dotDia =
      cfg.lineStyle.dotSize === "large"
        ? (effScale === "1k" ? 8 : 14)
        : (effScale === "1k" ? 6 : 10);
    const decoBgPaint = await tokens.makeSolidPaint("surface/decoration/background");

    for (let sIdx = 0; sIdx < cfg.series.length; sIdx++) {
      const s = cfg.series[sIdx];
      const scale = s.yAxis === "right" && rightScale ? rightScale : leftScale;
      const points: Point2D[] = [];
      for (let i = 0; i < catCount; i++) {
        const val = s.values[i] ?? 0;
        points.push({
          x: getCategoryX(i, catCount, plot, true, padX),
          y: valueToY(val, scale, plot)
        });
      }

      const singleSeriesNodes: SceneNode[] = [];
      const solidSeriesPaint = await makeSeriesSolidPaint(s, sIdx, tokens);

      // Area gradient fill (drawn behind line)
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

      // Line stroke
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

      // Dots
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

      // Point data labels
      if (cfg.lineStyle.showDataLabels) {
        for (let i = 0; i < points.length; i++) {
          const pt = points[i];
          const val = s.values[i] ?? 0;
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

  // =========================================================================
  // 3. Legend Layer
  // =========================================================================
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
      const leftStart = cfg.yAxis.unit
        ? Math.max(plot.left, unitLRight + (effScale === "1k" ? 12 : 24))
        : plot.left;
      legendFrame.x = Math.round(leftStart);
      legendFrame.y = Math.round(Math.max(4, axisVisualTop - axisGap - legendFrame.height));
    } else {
      legendFrame.x = Math.round(plot.left + (plot.width - legendFrame.width) / 2);
      legendFrame.y = Math.round(Math.min(cfg.height - legendFrame.height - 4, maxXLabelBottom + axisGap));
    }
  }

  // =========================================================================
  // 4. Optional Tooltip & Indicator Overlay
  // =========================================================================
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

      const val = s.values[activeIdx] ?? 0;
      const unitStr = cfg.tooltip.showUnit
        ? (s.yAxis === "right" && cfg.zAxis.enabled && !isHorizontalBar ? cfg.zAxis.unit : cfg.yAxis.unit).replace(/[()（）]/g, "").trim()
        : "";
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
      const rawTy = placeBelow
        ? activeY + ttOffset
        : Math.max(plot.top + 4, activeY - ttOffset - tt.height);
      tt.x = Math.round(tx);
      tt.y = Math.round(Math.max(plot.top + 4, Math.min(plot.bottom - tt.height - 4, rawTy)));
    } else {
      const placeRight = activeX + ttOffset + tt.width <= plot.right;
      const tx = placeRight
        ? activeX + ttOffset
        : Math.max(plot.left + 4, activeX - ttOffset - tt.width);
      const ty = Math.round(plot.top + (plot.height - tt.height) * 0.25);
      tt.x = Math.round(tx);
      tt.y = Math.max(plot.top + 4, Math.min(plot.bottom - tt.height - 4, ty));
    }
  }

  // Persist config & relaunch button for future one-click edit/redraw
  root.setPluginData(PLUGIN_DATA_KEY, JSON.stringify(cfg));
  root.setRelaunchData({ edit: "编辑 / 重绘图表" });

  return root;
}

const PIE_HIGH_SUBTRACT_PATHS = [
  "M 310 386 L 0 386 L 0 191.9453 C 18.4767 260.3945 80.8718 310.751 155 310.751 C 229.1282 310.751 291.5233 260.3945 310 191.9453 L 310 386 Z",
  "M 96.167 0 C 49.3576 18.4879 13.3003 58.385 0 107.6572 L 0 0 L 96.167 0 Z",
  "M 310 107.6572 C 296.6997 58.385 260.6424 18.4879 213.833 0 L 310 0 L 310 107.6572 Z"
];

function scaleSvgPathData(data: string, scale: number): string {
  return data.replace(/-?\d*\.?\d+(?:e[+-]?\d+)?/gi, num => {
    const scaled = Math.round(Number(num) * scale * 1000) / 1000;
    return String(scaled);
  });
}

async function createPieCornerDecoration(
  parent: FrameNode,
  s: number,
  flipX: boolean,
  x: number,
  y: number,
  blue100Paint: SolidPaint,
  strokeW: number,
  tokens: TokenResolver
): Promise<FrameNode> {
  const frameSize = 32 * s;
  const deco = figma.createFrame();
  deco.name = "装饰";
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
    const k = Math.round(sp.size * s * 1000) / 1000;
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

function matchSpacingToken(px4k: number, kind: "gap" | "padding"): string | null {
  const rounded = Math.round(px4k);
  const scaleMap: Record<number, string> = {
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

async function renderPieChart(
  root: FrameNode,
  cfg: ChartConfig,
  tokens: TokenResolver,
  fonts: LoadedFonts,
  effScale: "4k" | "1k"
): Promise<void> {
  const s = effScale === "1k" ? 0.5 : 1;
  const pad = cfg.showCardBg ? Math.round(32 * s) : 0;
  const availW = Math.max(80, cfg.width - pad * 2);
  const availH = Math.max(80, cfg.height - pad * 2);
  const innerRadius = Math.max(0, Math.min(0.92, Number.isFinite(cfg.pieStyle.innerRadius) ? cfg.pieStyle.innerRadius : 0.85));
  const showBg = cfg.pieStyle.showBg !== false;
  const isHighBg = showBg && cfg.pieStyle.bgStyle === "high";
  const showLegend = cfg.pieStyle.showLegend !== false;
  const legendGap = Math.max(0, Math.round((cfg.pieStyle.legendGap ?? 24) * s));

  let pieHost: FrameNode = root;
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
    const rootGapTok = matchSpacingToken(cfg.pieStyle.legendGap ?? 24, "gap");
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
      (pieArea as unknown as { lockAspectRatio?: () => void }).lockAspectRatio?.();
    } catch {}

    pieHost = pieArea;
    hostW = pieSide;
    hostH = availH;
    pieAvailW = pieSide;
    pieAvailH = availH;
  } else {
    try {
      (root as unknown as { lockAspectRatio?: () => void }).lockAspectRatio?.();
    } catch {}
  }

  let pieCx: number;
  let pieCy: number;
  let pieD: number;
  let outerRingD: number;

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

    // 1) Subtract perforated backdrop
    const subVec = figma.createVector();
    subVec.name = "Subtract";
    subVec.vectorPaths = PIE_HIGH_SUBTRACT_PATHS.map(p => ({
      windingRule: "NONZERO",
      data: scaleSvgPathData(p, sc)
    }));
    subVec.x = 0;
    subVec.y = 0;
    subVec.fills = [await tokens.makeSolidPaint("surface/fill/50")];
    subVec.strokes = [];
    bgFrame.appendChild(subVec);

    // 2) Bottom center highlight bar
    const barH = Math.max(1.5, 2.8 * sc);
    const barRect = figma.createRectangle();
    barRect.name = "Rectangle 34624194";
    barRect.resizeWithoutConstraints(panelW, barH);
    barRect.x = 0;
    barRect.y = panelH - barH;
    barRect.fills = [await tokens.makeCenterHighlightGradientPaint("data/blue-deep/50", "data/blue/100")];
    barRect.strokes = [];
    bgFrame.appendChild(barRect);

    // 3) Bottom corner triangle decorations
    const blue100Paint = await tokens.makeSolidPaint("data/blue/100");
    const cornerStrokeW = tokens.getFallbackFloat("chart/legend/border/width", effScale) || (effScale === "1k" ? 1 : 2);
    await createPieCornerDecoration(bgFrame, sc, false, 0, 354 * sc, blue100Paint, cornerStrokeW, tokens);
    await createPieCornerDecoration(bgFrame, sc, true, panelW - 32 * sc, 354 * sc, blue100Paint, cornerStrokeW, tokens);

    // 4) Center inner & outer rings inside bg frame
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
      const bgNodes: SceneNode[] = [];
      const outerStrokeW = tokens.getFallbackFloat("chart/pie/border/width", effScale) || (effScale === "1k" ? 2 : 4);
      const innerStrokeW = tokens.getFallbackFloat("chart/pie/outer/border/width", effScale) || (effScale === "1k" ? 3 : 6);
      let e1Ref: EllipseNode | null = null;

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

  // 2. Pie slices (Pie group)
  const sliceValues = cfg.series.map(sr => Math.max(0, Number(sr.values[0] ?? 0)));
  const slices = computePieSlices(sliceValues, cfg.pieStyle.startAngle, cfg.pieStyle.sliceGap);
  const pieNodes: SceneNode[] = [];

  for (const sl of slices) {
    const sr = cfg.series[sl.seriesIndex];
    if (!sr) continue;
    const arc = figma.createEllipse();
    arc.name = sr.name || `系列 ${sl.seriesIndex + 1}`;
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

  // 3. Optional center indicator (pieIndex) — disabled by default per user preference
  if (cfg.pieStyle.showCenterText && slices.length > 0) {
    const firstSlice = slices[0];
    const firstSeries = cfg.series[firstSlice.seriesIndex];
    const valStr = cfg.pieStyle.centerValue.trim() || `${Math.round(firstSlice.percent)}%`;
    const lblStr = cfg.pieStyle.centerLabel.trim() || (firstSeries?.name || "占比");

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

  // 4. Adaptive Pie Legend (legendPieGroup, spec 124:18914 & 3065:23345)
  if (showLegend && cfg.series.length > 0) {
    const legendType = cfg.pieStyle.legendType || "base";
    const contentMode = cfg.pieStyle.legendContentMode || "percent";
    const itemGap4k = Math.max(0, Math.round(cfg.pieStyle.legendItemGap ?? 8));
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

    const total = cfg.series.reduce((sum, item) => sum + Math.max(0, Number(item.values[0] ?? 0)), 0);
    const padV = Math.round(12 * s);
    const padH = Math.round(16 * s);

    const makePieText = async (
      parent: FrameNode,
      chars: string,
      fs: number,
      sizeTok: string,
      paint: SolidPaint,
      align: "LEFT" | "CENTER" | "RIGHT"
    ): Promise<TextNode> => {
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
    const barW4k = Math.max(6, Math.min(120, Math.round(cfg.pieStyle.legendBarWidth ?? 24)));
    const barPad4k = Math.max(0, Math.min(60, Math.round(cfg.pieStyle.legendBarPadding ?? 8)));
    const barFillW = Math.round(barW4k * s);
    const barBgPad = Math.round(barPad4k * s);
    const barBgW = barFillW + barBgPad * 2;
    const barPadTok = matchSpacingToken(barPad4k, "padding");
    const baseLabelNodes: TextNode[] = [];
    const baseValNodes: TextNode[] = [];
    const basePctNodes: TextNode[] = [];
    const highLabelNodes: TextNode[] = [];
    const highValNodes: TextNode[] = [];
    const highPctNodes: TextNode[] = [];

    for (let idx = 0; idx < cfg.series.length; idx++) {
      const sr = cfg.series[idx];
      const rawVal = Math.max(0, Number(sr.values[0] ?? 0));
      const pct = total > 0 ? (rawVal / total) * 100 : (100 / Math.max(1, cfg.series.length));
      const pctStr = `${pct.toFixed(2)}%`;
      const valStr = `${formatTickNumber(rawVal)}${unit}`;
      const labelStr = sr.name || `系列 ${idx + 1}`;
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

        // Top data cell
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

        // Middle vertical bar container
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

        // Bottom label cell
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
        // legendType === "base" (matching 3065:23345 — keep SPACE_BETWEEN Auto gap)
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

    // Standardize base legend column widths across all rows to widest element in each column
    const lockColumnWidth = (nodes: TextNode[]) => {
      if (nodes.length === 0) return;
      const maxW = Math.max(8, Math.ceil(Math.max(...nodes.map(n => n.width))));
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

async function renderProgressChart(
  root: FrameNode,
  cfg: ChartConfig,
  tokens: TokenResolver,
  fonts: LoadedFonts,
  effScale: "4k" | "1k"
): Promise<void> {
  const pad = cfg.showCardBg ? (effScale === "1k" ? 16 : 32) : 0;
  const availW = Math.max(120, cfg.width - pad * 2);
  const availH = Math.max(60, cfg.height - pad * 2);
  const ps = cfg.progressStyle;
  const isHoriz = ps.layout === "horizontal";
  const showRank = ps.showRank !== false;
  const showCursor = ps.showTipCursor !== false;
  const cursorStyle = ps.cursorStyle === "circle" ? "circle" : "rect";
  const valueMode = ps.valueMode === "raw" ? "raw" : "percent";
  const barH = Math.max(2, Math.min(40, Number.isFinite(ps.barHeight) ? ps.barHeight : (effScale === "1k" ? 6 : 12)));
  const rowGap = Math.max(0, Number.isFinite(ps.rowGap) ? ps.rowGap : (effScale === "1k" ? 8 : 16));
  const unit = ps.valueUnit ?? "";

  const items = cfg.series.map((s, idx) => ({
    name: s.name || `项目 ${idx + 1}`,
    val: Math.max(0, Number(s.values[0] ?? 0))
  }));
  const maxVal = ps.maxMode === "auto"
    ? Math.max(1, ...items.map(it => it.val))
    : 100;
  const formatProgressVal = (val: number): string =>
    valueMode === "percent"
      ? `${((val / maxVal) * 100).toFixed(2)}%`
      : `${formatTickNumber(val)}${unit}`;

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
  const cursorRectGlow: DropShadowEffect = {
    type: "DROP_SHADOW",
    color: { r: 0, g: 0.6667, b: 1, a: 1 },
    offset: { x: 0, y: 0 },
    radius: glowBlur,
    spread: 0,
    visible: true,
    blendMode: "NORMAL"
  };
  const decoBgRgb = tokens.getFallbackColor("surface/decoration/background");
  const cursorCircleGlow: DropShadowEffect = {
    type: "DROP_SHADOW",
    color: { r: decoBgRgb.r, g: decoBgRgb.g, b: decoBgRgb.b, a: 1 },
    offset: { x: 0, y: 0 },
    radius: glowBlur,
    spread: 0,
    visible: true,
    blendMode: "NORMAL"
  };

  const createRankBadge = async (rankNum: number): Promise<FrameNode> => {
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

  const createBarTrack = async (parent: FrameNode, trackW: number, ratio: number): Promise<FrameNode> => {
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
    const rowRefs: Array<{
      row: FrameNode;
      badgeCell: FrameNode | null;
      titleCell: FrameNode;
      valCell: FrameNode;
      ratio: number;
    }> = [];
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

      let badgeCell: FrameNode | null = null;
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

type AlarmLevel = "info" | "warning" | "error";

function resolveAlarmLevelAndLabel(rawVal: string): { level: AlarmLevel; label: string } {
  const trimmed = (rawVal || "").trim();
  const lower = trimmed.toLowerCase();
  if (lower === "error" || trimmed.includes("非常") || trimmed.includes("严重") || trimmed.includes("高危")) {
    return { level: "error", label: lower === "error" || !trimmed ? "非常紧急" : trimmed };
  }
  if (lower === "warning" || trimmed.includes("中等") || trimmed.includes("警告") || trimmed.includes("一般告警")) {
    return { level: "warning", label: lower === "warning" || !trimmed ? "中等紧急" : trimmed };
  }
  if (lower === "info" || !trimmed) {
    return { level: "info", label: "一般紧急" };
  }
  return { level: "info", label: trimmed };
}

function splitDualCell(rawVal: string): [string, string] {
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

function splitDateCell(rawVal: string): [string, string] {
  const text = (rawVal || "").trim();
  if (!text) return ["00:00:00", "2024-01-01"];
  const parts = text.includes("\n")
    ? text.split(/\r?\n/).map(s => s.trim()).filter(Boolean)
    : text.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    // Match 539:18615 mode=double: time (bigger, primary) on top, YYYY-MM-DD (smaller, secondary) below
    if (/^\d{4}[-/.]\d{1,2}[-/.]\d{1,2}$/.test(parts[0]) && /^\d{1,2}:\d{2}/.test(parts[1])) {
      return [parts[1], parts[0]];
    }
    return [parts[0], parts.slice(1).join(" ")];
  }
  return [parts[0], ""];
}

async function renderTableChart(
  root: FrameNode,
  cfg: ChartConfig,
  tokens: TokenResolver,
  fonts: LoadedFonts,
  effScale: "4k" | "1k"
): Promise<void> {
  const s = effScale === "1k" ? 0.5 : 1;
  const pad = cfg.showCardBg ? Math.round(32 * s) : 0;
  const availW = Math.max(120, cfg.width - pad * 2);
  const availH = Math.max(60, cfg.height - pad * 2);
  const ts = cfg.tableStyle;
  const cols = ts.columns.length > 0
    ? ts.columns
    : [{ id: "c1", title: "名称", type: "single" as const, widthMode: "fixed" as const, width: 168 }];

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

  const alarmPaints: Record<AlarmLevel, { bg: SolidPaint; border: SolidPaint; text: SolidPaint }> = {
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

  const hugCellsByCol = new Map<number, FrameNode[]>();
  const hugMaxWByCol = new Map<number, number>();

  const applyCellSizing = (cell: FrameNode, colIdx: number, rowH: number) => {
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

  const trackHugCell = (cell: FrameNode, colIdx: number) => {
    if (cols[colIdx]?.widthMode !== "hug") return;
    const list = hugCellsByCol.get(colIdx) || [];
    list.push(cell);
    hugCellsByCol.set(colIdx, list);
    const prev = hugMaxWByCol.get(colIdx) || 0;
    hugMaxWByCol.set(colIdx, Math.max(prev, Math.ceil(cell.width)));
  };

  const makeTextNode = async (
    parent: FrameNode,
    chars: string,
    font: FontName,
    fs: number,
    paint: SolidPaint,
    sizeTok: string,
    weightTok: string
  ): Promise<TextNode> => {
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

  // 1. Header row (head)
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
        col.title || `列 ${ci + 1}`,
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

  // 2. Data rows (cont)
  const rows = ts.rows.length > 0 ? ts.rows : [cols.map(() => "--")];
  for (let ri = 0; ri < rows.length; ri++) {
    const rowData = rows[ri];
    const hasBg =
      ts.zebraMode === "all" ||
      (ts.zebraMode === "odd" && ri % 2 === 0) ||
      (ts.zebraMode === "even" && ri % 2 === 1);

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
      const rawVal = rowData[ci] ?? "";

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
    const isDualCol = cols[ci]?.type === "dual";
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
