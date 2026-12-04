import { ChartConfig } from "./types";

export interface NiceScaleResult {
  min: number;
  max: number;
  step: number;
  ticks: number[]; // ascending from min to max
}

export interface PlotArea {
  left: number;
  top: number;
  right: number;
  bottom: number;
  width: number;
  height: number;
}

export interface Point2D {
  x: number;
  y: number;
}

function niceNum(range: number, round: boolean): number {
  if (range <= 0 || !Number.isFinite(range)) return 1;
  const exponent = Math.floor(Math.log10(range));
  const fraction = range / Math.pow(10, exponent);
  let niceFraction: number;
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

/**
 * Compute clean human-readable axis ticks.
 * `intervals` is the number of intervals between min and max (e.g. 4 => 5 tick lines: 0,10,20,30,40).
 */
export function computeNiceScale(
  rawMin: number,
  rawMax: number,
  intervals: number,
  autoRange: boolean
): NiceScaleResult {
  const safeIntervals = Math.max(1, Math.min(19, Math.round(intervals)));

  if (!autoRange) {
    const min = Number.isFinite(rawMin) ? rawMin : 0;
    const max = Number.isFinite(rawMax) && rawMax > min ? rawMax : min + 100;
    const step = (max - min) / safeIntervals;
    const ticks: number[] = [];
    for (let i = 0; i <= safeIntervals; i++) {
      ticks.push(Number((min + step * i).toFixed(4)));
    }
    return { min, max, step, ticks };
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

  const ticks: number[] = [];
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

export function formatTickNumber(n: number): string {
  if (!Number.isFinite(n)) return "0";
  const rounded = Math.round(n * 1000) / 1000;
  if (Math.abs(rounded) >= 10000) {
    return `${+(rounded / 10000).toFixed(1)}w`;
  }
  return String(rounded);
}

export function isHorizontalBarMode(cfg: ChartConfig): boolean {
  return (cfg.chartType === "bar" || cfg.chartType === "stacked-bar") && cfg.barStyle.orientation === "horizontal";
}

export function getDataExtent(
  cfg: ChartConfig,
  axis: "left" | "right"
): { min: number; max: number } {
  const catCount = Math.max(1, cfg.xAxis.categories.length);
  const targetSeries =
    isHorizontalBarMode(cfg) && axis === "left"
      ? cfg.series
      : cfg.series.filter(s => s.yAxis === axis);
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
        const v = s.values[i] ?? 0;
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
      const v = s.values[i] ?? 0;
      if (v < minV) minV = v;
      if (v > maxV) maxV = v;
    }
  }
  if (!Number.isFinite(minV)) minV = 0;
  if (!Number.isFinite(maxV)) maxV = 100;
  return { min: minV, max: maxV };
}

export function computePlotArea(
  cfg: ChartConfig,
  leftScale: NiceScaleResult,
  rightScale: NiceScaleResult | null,
  effScale: "4k" | "1k"
): PlotArea {
  const fontSize = effScale === "1k" ? 12 : 24;
  const charWidth = fontSize * 0.62;
  const horizontalBar = isHorizontalBarMode(cfg);

  const estimateLabelW = (str: string) => {
    let units = 0;
    for (const ch of str) {
      units += ch.charCodeAt(0) > 255 ? 1.0 : 0.62;
    }
    return Math.ceil(units * fontSize);
  };

  const scaleTickReserve = horizontalBar && cfg.xAxis.showScaleLine ? (effScale === "1k" ? 4 : 6) : 0;
  const leftLabelW = horizontalBar
    ? Math.max(
        fontSize,
        ...(cfg.xAxis.categories.length ? cfg.xAxis.categories : ["A"]).map(estimateLabelW)
      ) + scaleTickReserve
    : Math.ceil(
        Math.max(1, ...leftScale.ticks.map(t => formatTickNumber(t).length)) * charWidth
      );

  const padOuter = cfg.showCardBg ? (effScale === "1k" ? 16 : 32) : (effScale === "1k" ? 6 : 12);
  const yLabelGap = effScale === "1k" ? 6 : 12;

  let rightLabelW = 0;
  if (horizontalBar) {
    const lastTick = leftScale.ticks[leftScale.ticks.length - 1] ?? 0;
    rightLabelW = Math.ceil(formatTickNumber(lastTick).length * charWidth * 0.5) + (effScale === "1k" ? 2 : 4);
  } else if (rightScale && cfg.zAxis.enabled) {
    const maxRightTickLen = Math.max(
      1,
      ...rightScale.ticks.map(t => formatTickNumber(t).length)
    );
    rightLabelW = Math.ceil(maxRightTickLen * charWidth) + yLabelGap;
  }

  const axisGap = Number.isFinite(cfg.legend.axisGap)
    ? Math.max(0, cfg.legend.axisGap)
    : (effScale === "1k" ? 8 : 16);
  const hasTopLegend = cfg.legend.enabled && cfg.legend.position !== "bottom-center";
  const hasUnitOrTopLegend =
    Boolean(cfg.yAxis.unit) ||
    (!horizontalBar && Boolean(cfg.zAxis.enabled && cfg.zAxis.unit)) ||
    hasTopLegend;

  const topRowH = Math.ceil(fontSize * 1.15);
  const halfTickH = Math.ceil(topRowH / 2);
  const topGap = hasTopLegend ? axisGap : (effScale === "1k" ? 8 : 16);
  const bottomLegendH =
    cfg.legend.enabled && cfg.legend.position === "bottom-center"
      ? topRowH + axisGap
      : 0;
  const xLabelH =
    Math.ceil(fontSize * 1.3) + (!horizontalBar && cfg.xAxis.showScaleLine ? (effScale === "1k" ? 6 : 12) : (effScale === "1k" ? 6 : 10));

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

export function resolveBoundaryPad(
  cfg: ChartConfig,
  plot: PlotArea,
  count: number
): number {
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
    (plot.width / safeCount) * ratio * 0.5
  );
}

export function getCategoryX(
  index: number,
  count: number,
  plot: PlotArea,
  boundaryGap: boolean,
  boundaryGapSize = 0
): number {
  if (count <= 0) return plot.left;
  if (count === 1) return plot.left + plot.width / 2;
  if (boundaryGap) {
    const padX = Math.max(0, Math.min(boundaryGapSize, plot.width * 0.42));
    const innerW = Math.max(1, plot.width - padX * 2);
    return plot.left + padX + (innerW / (count - 1)) * index;
  }
  const step = plot.width / (count - 1);
  return plot.left + step * index;
}

export function getBarSlotWidth(
  count: number,
  plot: PlotArea,
  padX: number
): number {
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

export function valueToY(
  val: number,
  scale: NiceScaleResult,
  plot: PlotArea
): number {
  const span = scale.max - scale.min || 1;
  const ratio = (val - scale.min) / span;
  return plot.bottom - ratio * plot.height;
}

export function resolveBoundaryPadY(
  cfg: ChartConfig,
  plot: PlotArea,
  count: number
): number {
  if (cfg.xAxis.boundaryGap) {
    const raw = Number(cfg.xAxis.boundaryGapSize);
    const size = Number.isFinite(raw) ? raw : 0;
    return Math.max(0, Math.min(size, plot.height * 0.42));
  }
  const safeCount = Math.max(1, count);
  const ratio = Math.max(0.2, Math.min(0.88, cfg.barStyle.barWidthRatio));
  return Math.min(
    plot.height / (safeCount * 2),
    (plot.height / safeCount) * ratio * 0.5
  );
}

export function getCategoryY(
  index: number,
  count: number,
  plot: PlotArea,
  boundaryGap: boolean,
  boundaryGapSize = 0
): number {
  if (count <= 0) return plot.top;
  if (count === 1) return plot.top + plot.height / 2;
  if (boundaryGap) {
    const padY = Math.max(0, Math.min(boundaryGapSize, plot.height * 0.42));
    const innerH = Math.max(1, plot.height - padY * 2);
    return plot.top + padY + (innerH / (count - 1)) * index;
  }
  const step = plot.height / (count - 1);
  return plot.top + step * index;
}

export function getBarSlotHeight(
  count: number,
  plot: PlotArea,
  padY: number
): number {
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

export function valueToX(
  val: number,
  scale: NiceScaleResult,
  plot: PlotArea
): number {
  const span = scale.max - scale.min || 1;
  const ratio = (val - scale.min) / span;
  return plot.left + ratio * plot.width;
}

export interface CubicSegment {
  cp1: Point2D;
  cp2: Point2D;
  end: Point2D;
}

/**
 * Convert ordered points into smooth cubic Bezier segments (Catmull-Rom spline)
 * with Y coordinates clamped inside [minY, maxY] to prevent overshoot below baseline.
 */
export function catmullRomToCubicSegments(
  points: Point2D[],
  minY: number,
  maxY: number,
  tension = 0.22
): CubicSegment[] {
  if (points.length < 2) return [];
  const clampY = (y: number) => Math.max(minY, Math.min(maxY, y));
  const segs: CubicSegment[] = [];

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

export function buildVectorPathData(
  points: Point2D[],
  smooth: boolean,
  minY: number,
  maxY: number
): string {
  if (points.length === 0) return "";
  const fmt = (n: number) => (Math.round(n * 100) / 100).toString();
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

export function buildAreaPathData(
  points: Point2D[],
  baselineY: number,
  smooth: boolean,
  minY: number,
  maxY: number
): string {
  if (points.length < 2) return "";
  const fmt = (n: number) => (Math.round(n * 100) / 100).toString();
  const topPath = buildVectorPathData(points, smooth, minY, maxY);
  const last = points[points.length - 1];
  const first = points[0];
  return `${topPath} L ${fmt(last.x)} ${fmt(baselineY)} L ${fmt(first.x)} ${fmt(baselineY)} Z`;
}

export interface PieSliceGeometry {
  seriesIndex: number;
  value: number;
  percent: number; // 0 ~ 100
  startingAngle: number; // radians
  endingAngle: number; // radians
}

/**
 * Compute slice start/end angles (in radians, matching Figma Ellipse arcData)
 * with exact angular gap distribution summing to 2 * Math.PI.
 */
export function computePieSlices(
  values: number[],
  startAngleDeg: number,
  sliceGapDeg: number
): PieSliceGeometry[] {
  const safeStartDeg = Number.isFinite(startAngleDeg) ? startAngleDeg : -90;
  const startRad = (safeStartDeg * Math.PI) / 180;
  const entries = values
    .map((raw, idx) => ({ idx, val: Number.isFinite(raw) && raw > 0 ? raw : 0 }))
    .filter(item => item.val > 0);

  if (entries.length === 0) {
    if (values.length === 0) return [];
    const equalCount = values.length;
    const gapRad = equalCount <= 1 ? 0 : Math.min((Math.max(0, sliceGapDeg) * Math.PI) / 180, Math.PI / equalCount);
    const sweep = (Math.PI * 2 - gapRad * equalCount) / equalCount;
    let cursor = startRad + (equalCount > 1 ? gapRad / 2 : 0);
    return values.map((_, idx) => {
      const s = cursor;
      const e = s + sweep;
      cursor = e + gapRad;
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
  const gapRad = m <= 1 ? 0 : Math.min((Math.max(0, sliceGapDeg) * Math.PI) / 180, Math.PI / m);
  const usable = Math.PI * 2 - gapRad * m;
  let cursor = startRad + (m > 1 ? gapRad / 2 : 0);

  return entries.map(it => {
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
