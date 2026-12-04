export type ChartType = "line" | "bar" | "stacked-bar" | "pie" | "progress" | "table";
export type TableCellType = "alarm" | "single" | "dual" | "date";
export type TableWidthMode = "fixed" | "fill" | "hug";
export type PieLegendType = "base" | "high" | "bar";
export type PieLegendContentMode = "value" | "percent" | "value-percent";
export type PieLegendDotStyle = "double" | "solid";

export interface TableColumnConfig {
  id: string;
  title: string;
  type: TableCellType;
  widthMode: TableWidthMode;
  width: number;
}

export interface TableStyleConfig {
  showHeader: boolean;
  columnGap: boolean;
  zebraMode: "odd" | "even" | "all" | "none";
  rowGap: number;
  headerHeight: number;
  rowHeight: number;
  columns: TableColumnConfig[];
  rows: string[][];
}
export type ScaleMode = "4k" | "1k" | "inherit";
export type SeriesColorKey =
  | "blue"
  | "yellow"
  | "green"
  | "orange"
  | "red"
  | "violet"
  | "blue-light";

export interface SeriesConfig {
  id: string;
  name: string;
  values: number[];
  color: SeriesColorKey;
  customColor?: string; // Hardcoded hex color for 7th+ series or manual custom color
  yAxis: "left" | "right";
  dashed: boolean;
}

export interface ChartConfig {
  chartType: ChartType;
  title: string;
  width: number;
  height: number;
  scaleMode: ScaleMode;
  showCardBg: boolean;
  bindVariables: boolean;

  xAxis: {
    categories: string[];
    showAxisLine: boolean;
    showScaleLine: boolean;
    showGrid: boolean;
    boundaryGap: boolean;
    boundaryGapSize: number; // px padding on left/right edges when boundaryGap is enabled
  };

  yAxis: {
    tickCount: number; // 3 | 4 | 5 | 6 (number of intervals or label rows)
    showAxisLine: boolean;
    showGrid: boolean;
    gridDashed: boolean;
    unit: string;
    autoRange: boolean;
    min: number;
    max: number;
  };

  zAxis: {
    enabled: boolean;
    unit: string;
    autoRange: boolean;
    min: number;
    max: number;
  };

  series: SeriesConfig[];

  lineStyle: {
    smooth: boolean;
    areaFill: boolean;
    areaOpacity: "50" | "25";
    dotStyle: "none" | "hollow" | "solid";
    dotSize: "small" | "large";
    showDataLabels: boolean;
  };

  barStyle: {
    orientation: "vertical" | "horizontal";
    barFill: "gradient" | "solid";
    barWidthRatio: number; // 0.25 ~ 0.85
    barGroupGap: number;   // px gap between bars in same category
    barRadius: "none" | "sm" | "md" | "lg";
    showDataLabels: boolean;
  };

  legend: {
    enabled: boolean;
    position: "top-right" | "top-left" | "bottom-center";
    swatch: "line" | "square" | "dot";
    lineLength: number;
    lineThickness: number;
    squareWidth: number;
    squareHeight: number;
    dotSize: number;
    swatchRadius: number; // 0 | 1 | 2 | 3 | 4
    axisGap: number; // 4 | 8 | 12 | 16 | 24
  };

  tooltip: {
    enabled: boolean;
    activeIndex: number;
    showIndicatorLine: boolean;
    showUnit: boolean;
    radius: number;
  };

  pieStyle: {
    innerRadius: number;      // 0 ~ 0.92 (default 0.85)
    sliceGap: number;         // gap in degrees between slices (default 3.6)
    startAngle: number;       // start angle in degrees (default -90 = 12 o'clock)
    showBg: boolean;          // render decorative bg
    bgStyle: "base" | "high"; // background style preset ("base" rings vs "high" tech base)
    showCenterText: boolean;  // optional center pieIndex text
    centerValue: string;
    centerLabel: string;
    showLegend: boolean;
    legendType: PieLegendType;
    legendContentMode: PieLegendContentMode;
    legendGap: number;
    legendItemGap: number;
    legendUnit: string;
    legendBarWidth: number;
    legendBarPadding: number;
    legendDotStyle: PieLegendDotStyle;
  };

  progressStyle: {
    layout: "vertical" | "horizontal";
    showRank: boolean;
    showTipCursor: boolean;
    cursorStyle: "rect" | "circle";
    valueMode: "raw" | "percent";
    barHeight: number;
    rowGap: number;
    valueUnit: string;
    maxMode: "100" | "auto";
  };

  tableStyle: TableStyleConfig;
}

export interface CustomPreset {
  id: string;
  name: string;
  description: string;
  builtin?: boolean;
  config: ChartConfig;
}

export interface TokenBindingStats {
  localHits: number;
  importedHits: number;
  fallbackCount: number;
  totalCatalogTokens: number;
  hasSemanticCommonModes: boolean;
}

export interface SelectionState {
  hasSelection: boolean;
  isPluginChart: boolean;
  nodeId: string | null;
  nodeName: string | null;
  nodeWidth: number | null;
  nodeHeight: number | null;
  config: ChartConfig | null;
}
