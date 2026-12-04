import { ChartConfig, CustomPreset, SeriesColorKey, TableCellType, TableColumnConfig } from "./types";

export const SERIES_PALETTE: Record<
  SeriesColorKey,
  {
    label: string;
    hex: string;
    token100: string;
    token50: string;
    token25: string;
    token0: string;
  }
> = {
  blue: {
    label: "主蓝",
    hex: "#00AAFF",
    token100: "data/blue/100",
    token50: "data/blue/50",
    token25: "data/blue/25",
    token0: "data/blue/0"
  },
  yellow: {
    label: "琥珀黄",
    hex: "#FDCF3A",
    token100: "data/yellow/100",
    token50: "data/yellow/50",
    token25: "data/yellow/25",
    token0: "data/yellow/0"
  },
  green: {
    label: "青翠绿",
    hex: "#08FFBC",
    token100: "data/green/100",
    token50: "data/green/50",
    token25: "data/green/25",
    token0: "data/green/0"
  },
  orange: {
    label: "活力橙",
    hex: "#FD7A3A",
    token100: "data/orange/100",
    token50: "data/orange/50",
    token25: "data/orange/25",
    token0: "data/orange/0"
  },
  red: {
    label: "告警红",
    hex: "#F84A4A",
    token100: "data/red/100",
    token50: "data/red/50",
    token25: "data/red/25",
    token0: "data/red/0"
  },
  violet: {
    label: "极光紫",
    hex: "#AC60EA",
    token100: "data/violet/100",
    token50: "data/violet/50",
    token25: "data/violet/25",
    token0: "data/violet/0"
  },
  "blue-light": {
    label: "浅天蓝",
    hex: "#91E2FF",
    token100: "data/blue-light/100",
    token50: "data/blue-light/50",
    token25: "data/blue-light/25",
    token0: "data/blue-light/0"
  }
};

export const COLOR_CYCLE: SeriesColorKey[] = [
  "blue",
  "yellow",
  "green",
  "orange",
  "red",
  "violet",
  "blue-light"
];

export const EXTRA_CUSTOM_HEX: string[] = [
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

export function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const clean = (hex || "").replace(/^#/, "").trim();
  const full = clean.length === 3
    ? clean.split("").map(ch => ch + ch).join("")
    : clean.padEnd(6, "0").slice(0, 6);
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return { r: 0, g: 0.6667, b: 1 };
  return {
    r: ((num >> 16) & 255) / 255,
    g: ((num >> 8) & 255) / 255,
    b: (num & 255) / 255
  };
}

export const DEFAULT_CHART_CONFIG: ChartConfig = {
  chartType: "line",
  title: "未来七天趋势监测",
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
    unit: "(℃)",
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
    { id: "s1", name: "最高温度", values: [26, 28, 24, 27, 29, 25, 27], color: "yellow", yAxis: "left", dashed: false },
    { id: "s2", name: "平均温度", values: [20, 23, 21, 22, 24, 21, 22], color: "green", yAxis: "left", dashed: true },
    { id: "s3", name: "最低温度", values: [15, 11, 17, 19, 12, 14, 16], color: "blue", yAxis: "left", dashed: false }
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
      { id: "c1", title: "告警等级", type: "alarm", widthMode: "fixed", width: 168 },
      { id: "c2", title: "告警内容", type: "single", widthMode: "fill", width: 200 },
      { id: "c3", title: "供/回温(℃)", type: "dual", widthMode: "fill", width: 200 },
      { id: "c4", title: "时间", type: "date", widthMode: "fill", width: 200 }
    ],
    rows: [
      ["error", "一号换热站压力偏高", "13.1 | 23.1", "14:42:48 2024-06-24"],
      ["warning", "温度测量值偏高", "15.4 | 21.8", "14:38:15 2024-06-24"],
      ["info", "流量波动提醒", "12.8 | 22.0", "14:25:09 2024-06-24"],
      ["info", "二号泵运行状态正常", "14.2 | 24.5", "14:10:33 2024-06-24"]
    ]
  }
};

const VALID_CHART_TYPES = new Set(["line", "bar", "stacked-bar", "pie", "progress", "table"]);
const VALID_CELL_TYPES = new Set<TableCellType>(["alarm", "single", "dual", "date"]);
const VALID_ZEBRA_MODES = new Set(["odd", "even", "all", "none"]);

export function cloneConfig(cfg: ChartConfig): ChartConfig {
  return JSON.parse(JSON.stringify(cfg));
}

export function normalizeConfig(raw: Partial<ChartConfig>): ChartConfig {
  const base = cloneConfig(DEFAULT_CHART_CONFIG);
  const scaleMode = raw.scaleMode ?? base.scaleMode;
  const is1k = scaleMode === "1k";
  const defGapSize = is1k ? 24 : 48;
  const defLegend = is1k
    ? { lineLength: 14, lineThickness: 2, squareWidth: 10, squareHeight: 10, dotSize: 8, swatchRadius: 0, axisGap: 8 }
    : { lineLength: 24, lineThickness: 3, squareWidth: 16, squareHeight: 16, dotSize: 12, swatchRadius: 0, axisGap: 16 };
  const rawType = raw.chartType as string | undefined;
  const isLegacyArea = rawType === "area";

  return {
    chartType: isLegacyArea
      ? "line"
      : (rawType && VALID_CHART_TYPES.has(rawType) ? (rawType as ChartConfig["chartType"]) : base.chartType),
    title: raw.title ?? base.title,
    width: typeof raw.width === "number" ? raw.width : base.width,
    height: typeof raw.height === "number" ? raw.height : base.height,
    scaleMode,
    showCardBg: raw.showCardBg ?? base.showCardBg,
    bindVariables: raw.bindVariables ?? base.bindVariables,
    xAxis: {
      categories: raw.xAxis?.categories?.length ? [...raw.xAxis.categories] : [...base.xAxis.categories],
      showAxisLine: raw.xAxis?.showAxisLine ?? base.xAxis.showAxisLine,
      showScaleLine: raw.xAxis?.showScaleLine ?? base.xAxis.showScaleLine,
      showGrid: raw.xAxis?.showGrid ?? base.xAxis.showGrid,
      boundaryGap: raw.xAxis?.boundaryGap ?? true,
      boundaryGapSize: typeof raw.xAxis?.boundaryGapSize === "number" ? raw.xAxis.boundaryGapSize : defGapSize
    },
    yAxis: {
      tickCount: raw.yAxis?.tickCount ?? base.yAxis.tickCount,
      showAxisLine: raw.yAxis?.showAxisLine ?? base.yAxis.showAxisLine,
      showGrid: raw.yAxis?.showGrid ?? base.yAxis.showGrid,
      gridDashed: raw.yAxis?.gridDashed ?? base.yAxis.gridDashed,
      unit: raw.yAxis?.unit ?? base.yAxis.unit,
      autoRange: raw.yAxis?.autoRange ?? base.yAxis.autoRange,
      min: raw.yAxis?.min ?? base.yAxis.min,
      max: raw.yAxis?.max ?? base.yAxis.max
    },
    zAxis: {
      enabled: raw.zAxis?.enabled ?? base.zAxis.enabled,
      unit: raw.zAxis?.unit ?? base.zAxis.unit,
      autoRange: raw.zAxis?.autoRange ?? base.zAxis.autoRange,
      min: raw.zAxis?.min ?? base.zAxis.min,
      max: raw.zAxis?.max ?? base.zAxis.max
    },
    series: raw.series?.length
      ? raw.series.map((s, idx) => {
          const item: ChartConfig["series"][number] = {
            ...s,
            values: [...(s.values || [])]
          };
          if (idx >= 6 && !item.customColor) {
            item.customColor = EXTRA_CUSTOM_HEX[(idx - 6) % EXTRA_CUSTOM_HEX.length];
          }
          return item;
        })
      : base.series,
    lineStyle: {
      smooth: raw.lineStyle?.smooth ?? base.lineStyle.smooth,
      areaFill: isLegacyArea ? true : (raw.lineStyle?.areaFill ?? base.lineStyle.areaFill),
      areaOpacity: raw.lineStyle?.areaOpacity ?? "25",
      dotStyle: raw.lineStyle?.dotStyle ?? base.lineStyle.dotStyle,
      dotSize: raw.lineStyle?.dotSize ?? base.lineStyle.dotSize,
      showDataLabels: raw.lineStyle?.showDataLabels ?? base.lineStyle.showDataLabels
    },
    barStyle: {
      orientation: raw.barStyle?.orientation === "horizontal" ? "horizontal" : "vertical",
      barFill: raw.barStyle?.barFill ?? base.barStyle.barFill,
      barWidthRatio: raw.barStyle?.barWidthRatio ?? base.barStyle.barWidthRatio,
      barGroupGap: raw.barStyle?.barGroupGap ?? base.barStyle.barGroupGap,
      barRadius: raw.barStyle?.barRadius ?? base.barStyle.barRadius,
      showDataLabels: raw.barStyle?.showDataLabels ?? base.barStyle.showDataLabels
    },
    legend: {
      enabled: raw.legend?.enabled ?? base.legend.enabled,
      position: raw.legend?.position ?? base.legend.position,
      swatch: raw.legend?.swatch ?? base.legend.swatch,
      lineLength: typeof raw.legend?.lineLength === "number" ? raw.legend.lineLength : defLegend.lineLength,
      lineThickness: typeof raw.legend?.lineThickness === "number" ? raw.legend.lineThickness : defLegend.lineThickness,
      squareWidth: typeof raw.legend?.squareWidth === "number" ? raw.legend.squareWidth : defLegend.squareWidth,
      squareHeight: typeof raw.legend?.squareHeight === "number" ? raw.legend.squareHeight : defLegend.squareHeight,
      dotSize: typeof raw.legend?.dotSize === "number" ? raw.legend.dotSize : defLegend.dotSize,
      swatchRadius: typeof raw.legend?.swatchRadius === "number" ? raw.legend.swatchRadius : defLegend.swatchRadius,
      axisGap: typeof raw.legend?.axisGap === "number" ? raw.legend.axisGap : defLegend.axisGap
    },
    tooltip: {
      enabled: raw.tooltip?.enabled ?? base.tooltip.enabled,
      activeIndex: raw.tooltip?.activeIndex ?? base.tooltip.activeIndex,
      showIndicatorLine: raw.tooltip?.showIndicatorLine ?? base.tooltip.showIndicatorLine,
      showUnit: raw.tooltip?.showUnit ?? base.tooltip.showUnit,
      radius: typeof raw.tooltip?.radius === "number" ? raw.tooltip.radius : 0
    },
    pieStyle: {
      innerRadius: typeof raw.pieStyle?.innerRadius === "number" ? raw.pieStyle.innerRadius : base.pieStyle.innerRadius,
      sliceGap: typeof raw.pieStyle?.sliceGap === "number" ? raw.pieStyle.sliceGap : base.pieStyle.sliceGap,
      startAngle: typeof raw.pieStyle?.startAngle === "number" ? raw.pieStyle.startAngle : base.pieStyle.startAngle,
      showBg: raw.pieStyle?.showBg ?? base.pieStyle.showBg,
      bgStyle: raw.pieStyle?.bgStyle === "high" ? "high" : "base",
      showCenterText: raw.pieStyle?.showCenterText ?? base.pieStyle.showCenterText,
      centerValue: raw.pieStyle?.centerValue ?? base.pieStyle.centerValue,
      centerLabel: raw.pieStyle?.centerLabel ?? base.pieStyle.centerLabel,
      showLegend: raw.pieStyle?.showLegend ?? base.pieStyle.showLegend,
      legendType: raw.pieStyle?.legendType === "high" || raw.pieStyle?.legendType === "bar" ? raw.pieStyle.legendType : "base",
      legendContentMode: (() => {
        const m = raw.pieStyle?.legendContentMode;
        if (m === "value" || m === "percent" || m === "value-percent") return m;
        const legacyNum = (raw.pieStyle as { legendContentNum?: number } | undefined)?.legendContentNum;
        if (legacyNum === 3) return "value-percent";
        return base.pieStyle.legendContentMode;
      })(),
      legendGap: Math.max(0, Math.min(120, Math.round(typeof raw.pieStyle?.legendGap === "number" && Number.isFinite(raw.pieStyle.legendGap) ? raw.pieStyle.legendGap : base.pieStyle.legendGap))),
      legendItemGap: Math.max(0, Math.min(40, Math.round(typeof raw.pieStyle?.legendItemGap === "number" && Number.isFinite(raw.pieStyle.legendItemGap) ? raw.pieStyle.legendItemGap : base.pieStyle.legendItemGap))),
      legendUnit: typeof raw.pieStyle?.legendUnit === "string" ? raw.pieStyle.legendUnit : base.pieStyle.legendUnit,
      legendBarWidth: Math.max(6, Math.min(120, Math.round(typeof raw.pieStyle?.legendBarWidth === "number" && Number.isFinite(raw.pieStyle.legendBarWidth) ? raw.pieStyle.legendBarWidth : base.pieStyle.legendBarWidth))),
      legendBarPadding: Math.max(0, Math.min(60, Math.round(typeof raw.pieStyle?.legendBarPadding === "number" && Number.isFinite(raw.pieStyle.legendBarPadding) ? raw.pieStyle.legendBarPadding : base.pieStyle.legendBarPadding))),
      legendDotStyle: raw.pieStyle?.legendDotStyle === "solid" ? "solid" : "double"
    },
    progressStyle: {
      layout: raw.progressStyle?.layout === "horizontal" ? "horizontal" : "vertical",
      showRank: raw.progressStyle?.showRank ?? base.progressStyle.showRank,
      showTipCursor: raw.progressStyle?.showTipCursor ?? base.progressStyle.showTipCursor,
      cursorStyle: raw.progressStyle?.cursorStyle === "circle" ? "circle" : "rect",
      valueMode: raw.progressStyle?.valueMode === "raw" ? "raw" : "percent",
      barHeight: typeof raw.progressStyle?.barHeight === "number" ? raw.progressStyle.barHeight : (is1k ? 6 : 12),
      rowGap: typeof raw.progressStyle?.rowGap === "number" ? raw.progressStyle.rowGap : (is1k ? 8 : 16),
      valueUnit: raw.progressStyle?.valueUnit ?? base.progressStyle.valueUnit,
      maxMode: raw.progressStyle?.maxMode === "auto" ? "auto" : "100"
    },
    tableStyle: (() => {
      const rawTs = raw.tableStyle;
      const rawCols = Array.isArray(rawTs?.columns) && rawTs.columns.length > 0
        ? rawTs.columns
        : base.tableStyle.columns;
      const cols: TableColumnConfig[] = rawCols.map((c, idx) => {
        const w = typeof c?.width === "number" && Number.isFinite(c.width) ? c.width : 168;
        const clampedW = Math.max(60, Math.min(1200, Math.round(w)));
        return {
          id: typeof c?.id === "string" && c.id ? c.id : `c${idx + 1}`,
          title: typeof c?.title === "string" ? c.title : `列 ${idx + 1}`,
          type: c?.type && VALID_CELL_TYPES.has(c.type) ? c.type : "single",
          widthMode: c?.widthMode === "fixed" || c?.widthMode === "fill" || c?.widthMode === "hug"
            ? c.widthMode
            : (idx === 0 ? "fixed" : "fill"),
          width: clampedW
        };
      });
      const rawRows = Array.isArray(rawTs?.rows) && rawTs.rows.length > 0
        ? rawTs.rows
        : base.tableStyle.rows;
      const colCount = cols.length;
      const rows: string[][] = rawRows.map(r => {
        const arr = Array.isArray(r) ? r : [];
        return Array.from({ length: colCount }, (_, ci) => {
          const v = arr[ci];
          return v !== undefined && v !== null ? String(v) : "";
        });
      });
      const rawRowGap = typeof rawTs?.rowGap === "number" && Number.isFinite(rawTs.rowGap)
        ? rawTs.rowGap
        : base.tableStyle.rowGap;
      const rawHeaderH = typeof rawTs?.headerHeight === "number" && Number.isFinite(rawTs.headerHeight)
        ? rawTs.headerHeight
        : base.tableStyle.headerHeight;
      const rawRowH = typeof rawTs?.rowHeight === "number" && Number.isFinite(rawTs.rowHeight)
        ? rawTs.rowHeight
        : base.tableStyle.rowHeight;
      return {
        showHeader: rawTs?.showHeader ?? base.tableStyle.showHeader,
        columnGap: rawTs?.columnGap ?? base.tableStyle.columnGap,
        zebraMode: rawTs?.zebraMode && VALID_ZEBRA_MODES.has(rawTs.zebraMode) ? rawTs.zebraMode : base.tableStyle.zebraMode,
        rowGap: Math.max(0, Math.min(40, Math.round(rawRowGap))),
        headerHeight: Math.max(24, Math.min(240, Math.round(rawHeaderH))),
        rowHeight: Math.max(24, Math.min(240, Math.round(rawRowH))),
        columns: cols,
        rows
      };
    })()
  };
}

export type RandomPattern = "smooth" | "trend-up" | "volatile" | "bimodal";

export function generateRealisticSeries(
  count: number,
  pattern: RandomPattern,
  minVal = 15,
  maxVal = 95,
  seedOffset = 0
): number[] {
  const out: number[] = [];
  const span = Math.max(10, maxVal - minVal);
  for (let i = 0; i < count; i++) {
    const t = count <= 1 ? 0 : i / (count - 1);
    const jitter = (Math.random() - 0.5) * 0.22;
    let norm = 0.5;
    if (pattern === "smooth") {
      norm = 0.52 + 0.28 * Math.sin(t * Math.PI * 2 + seedOffset) + jitter * 0.5;
    } else if (pattern === "trend-up") {
      norm = 0.2 + 0.65 * t + jitter * 0.65;
    } else if (pattern === "volatile") {
      norm = 0.18 + 0.72 * Math.random();
    } else {
      const peak1 = Math.exp(-Math.pow((t - 0.28) / 0.15, 2));
      const peak2 = Math.exp(-Math.pow((t - 0.74) / 0.16, 2));
      norm = 0.18 + 0.68 * Math.max(peak1, peak2) + jitter * 0.4;
    }
    norm = Math.max(0.05, Math.min(0.98, norm));
    out.push(Math.round(minVal + norm * span));
  }
  return out;
}

/**
 * Parse Excel/TSV or CSV text into categories & series.
 * Supports two common layouts:
 * 1) Columns = series, Row 1 = headers (first col = X axis header, rest = series names):
 *    月份	电耗	水耗
 *    1月	42	28
 * 2) Simple comma/space separated single-row values or `系列名: 10, 20, 30`
 */
export function parseTabularData(rawText: string): {
  categories?: string[];
  series: Array<{ name: string; values: number[] }>;
} {
  const lines = rawText
    .split(/\r?\n/)
    .map(l => l.trim())
    .filter(Boolean);
  if (lines.length === 0) {
    throw new Error("粘贴内容为空");
  }

  // Check if `name: v1, v2, v3` format
  if (lines.every(l => l.includes(":") || l.includes("："))) {
    const series: Array<{ name: string; values: number[] }> = [];
    let maxLen = 0;
    for (const line of lines) {
      const idx = Math.max(line.indexOf(":"), line.indexOf("："));
      const name = line.slice(0, idx).trim() || `系列${series.length + 1}`;
      const nums = line
        .slice(idx + 1)
        .trim()
        .split(/[\t,，\s]+/)
        .map(s => s.trim())
        .filter(s => s.length > 0)
        .map(Number)
        .filter(n => !Number.isNaN(n));
      if (nums.length > 0) {
        maxLen = Math.max(maxLen, nums.length);
        series.push({ name, values: nums });
      }
    }
    if (series.length === 0) throw new Error("未解析到有效数字");
    return { series };
  }

  const sep = lines[0].includes("\t") ? "\t" : /[,，]/;
  const rows = lines.map(l => l.split(sep).map(c => c.trim()));

  if (rows.length === 1) {
    // Single row of numbers
    const nums = rows[0].map(Number).filter(n => !Number.isNaN(n));
    if (nums.length > 0) {
      return { series: [{ name: "系列 1", values: nums }] };
    }
    throw new Error("单行数据未识别到数字");
  }

  // Detect header row (row 0 has non-numeric cells in col >= 1)
  const firstRowNums = rows[0].slice(1).every(c => c !== "" && !Number.isNaN(Number(c)));
  const hasHeader = !firstRowNums;
  const dataRows = hasHeader ? rows.slice(1) : rows;
  const colCount = Math.max(...dataRows.map(r => r.length));

  if (colCount < 2) {
    // Single column of numbers
    const nums = dataRows.map(r => Number(r[0])).filter(n => !Number.isNaN(n));
    if (nums.length === 0) throw new Error("未检测到多列数据或有效数值");
    return { series: [{ name: "系列 1", values: nums }] };
  }

  const categories = dataRows.map((r, idx) => r[0] || `类目${idx + 1}`);
  const series: Array<{ name: string; values: number[] }> = [];
  for (let c = 1; c < colCount; c++) {
    const sName = (hasHeader && rows[0][c]) ? rows[0][c] : `系列 ${c}`;
    const values = dataRows.map(r => {
      const n = Number(r[c]);
      return Number.isNaN(n) ? 0 : n;
    });
    series.push({ name: sName, values });
  }

  return { categories, series };
}
