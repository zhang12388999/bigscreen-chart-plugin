import { DEFAULT_CHART_CONFIG, normalizeConfig } from "./presets";
import { PLUGIN_DATA_KEY, renderChart } from "./renderer";
import { TokenResolver } from "./tokens";
import { ChartConfig, CustomPreset, SelectionState } from "./types";

const CUSTOM_PRESETS_KEY = "bigscreen_chart_custom_presets";

figma.showUI(__html__, { width: 920, height: 640, themeColors: true });

function findChartRoot(node: SceneNode): FrameNode | null {
  let cur: BaseNode | null = node;
  while (cur && cur.type !== "PAGE" && cur.type !== "DOCUMENT") {
    if (cur.type === "FRAME" && cur.getPluginData(PLUGIN_DATA_KEY)) {
      return cur;
    }
    cur = cur.parent;
  }
  return null;
}

function inspectSelection(): SelectionState {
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
    let parsed: ChartConfig | null = null;
    try {
      const raw = chartRoot.getPluginData(PLUGIN_DATA_KEY);
      if (raw) parsed = normalizeConfig(JSON.parse(raw));
    } catch {}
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

async function loadCustomPresets(): Promise<CustomPreset[]> {
  try {
    const raw = await figma.clientStorage.getAsync(CUSTOM_PRESETS_KEY);
    if (Array.isArray(raw)) return raw;
  } catch {}
  return [];
}

async function saveCustomPresets(list: CustomPreset[]): Promise<void> {
  await figma.clientStorage.setAsync(CUSTOM_PRESETS_KEY, list);
}

async function collectLiveColors(resolver: TokenResolver) {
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

figma.ui.onmessage = async (msg: { type: string; [key: string]: any }) => {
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
      const cfg = msg.config as ChartConfig;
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
      figma.notify("已生成图表并绑定规范变量");
      return;
    }

    if (msg.type === "update-chart" || msg.type === "redraw-selected-size") {
      const cfg = msg.config as ChartConfig;
      const targetId = msg.nodeId as string | undefined;
      let existing: FrameNode | null = null;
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
          message: "未选中可更新的插件图表，请先选中画布上的插件图表"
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
      figma.notify("已按新配置/尺寸重新对齐重绘图表");
      return;
    }

    if (msg.type === "save-preset") {
      const preset = msg.preset as CustomPreset;
      const list = await loadCustomPresets();
      const idx = list.findIndex(p => p.id === preset.id);
      if (idx >= 0) list[idx] = preset;
      else list.unshift(preset);
      await saveCustomPresets(list);
      figma.ui.postMessage({ type: "presets-updated", customPresets: list });
      figma.notify(`已保存预设「${preset.name}」`);
      return;
    }

    if (msg.type === "delete-preset") {
      const id = msg.id as string;
      const list = (await loadCustomPresets()).filter(p => p.id !== id);
      await saveCustomPresets(list);
      figma.ui.postMessage({ type: "presets-updated", customPresets: list });
      figma.notify("已删除自定义预设");
      return;
    }

    if (msg.type === "import-presets") {
      const incoming = msg.presets as CustomPreset[];
      if (!Array.isArray(incoming)) throw new Error("预设格式错误");
      const cur = await loadCustomPresets();
      const merged = [...incoming, ...cur.filter(c => !incoming.some(i => i.id === c.id))];
      await saveCustomPresets(merged);
      figma.ui.postMessage({ type: "presets-updated", customPresets: merged });
      figma.notify(`已导入 ${incoming.length} 套预设`);
      return;
    }
  } catch (err: any) {
    figma.ui.postMessage({
      type: "error",
      message: err?.message || String(err)
    });
  }
};
