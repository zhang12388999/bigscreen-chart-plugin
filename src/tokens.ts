import { TOKEN_REGISTRY, TokenSpec } from "./tokenRegistry";
import { ScaleMode, TokenBindingStats } from "./types";

const COMP_COMMON_1K_FALLBACKS: Record<string, number> = {
  "chart/grid/border/width": 1,
  "chart/axis/border/width": 2,
  "chart/line/width": 2,
  "chart/pie/border/width": 2,
  "chart/pie/outer/border/width": 3,
  "chart/legend/border/width": 1,
  "chart/progress/border/width": 2,
  "chart/tooltip/radius": 2
};

export interface RgbaColor {
  r: number;
  g: number;
  b: number;
  a: number;
}

export class TokenResolver {
  private localByCollName = new Map<string, Variable>();
  private localByName = new Map<string, Variable>();
  private localById = new Map<string, Variable>();
  private collDefaultModeById = new Map<string, string>();
  private resolvedCache = new Map<string, Variable | null>();
  private failedKeys = new Set<string>();
  private semCommonColl: VariableCollection | null = null;
  private mode4kId: string | null = null;
  private mode1kId: string | null = null;
  private enableBind = true;
  private scaleMode: ScaleMode = "4k";
  private importedCount = 0;

  async init(scaleMode: ScaleMode, enableBind: boolean): Promise<void> {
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

    const collNameById = new Map<string, string>();
    for (const c of colls) {
      collNameById.set(c.id, c.name);
      this.collDefaultModeById.set(c.id, c.defaultModeId || c.modes[0]?.modeId || "");
      if (c.name === "Semantic Common") {
        this.semCommonColl = c;
        this.mode4kId = c.modes.find(m => m.name === "4k")?.modeId ?? null;
        this.mode1kId = c.modes.find(m => m.name === "1k")?.modeId ?? null;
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

  getStats(): TokenBindingStats {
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

  async resolve(tokenName: string): Promise<Variable | null> {
    if (!this.enableBind) return null;
    if (this.resolvedCache.has(tokenName)) {
      return this.resolvedCache.get(tokenName) ?? null;
    }

    const spec: TokenSpec | undefined = TOKEN_REGISTRY[tokenName];
    let found: Variable | null = null;

    if (spec) {
      found =
        this.localByCollName.get(`${spec.coll}::${spec.name}`) ??
        this.localByName.get(spec.name) ??
        null;

      if (!found && spec.key && !this.failedKeys.has(spec.key)) {
        try {
          const imported = await figma.variables.importVariableByKeyAsync(spec.key);
          if (imported) {
            found = imported;
            this.importedCount++;
          } else {
            this.failedKeys.add(spec.key);
          }
        } catch {
          this.failedKeys.add(spec.key);
        }
      }
    } else {
      found = this.localByName.get(tokenName) ?? null;
    }

    this.resolvedCache.set(tokenName, found);
    return found;
  }

  async prewarm(tokenNames: string[]): Promise<void> {
    const uniq = Array.from(new Set(tokenNames));
    await Promise.all(uniq.map(name => this.resolve(name)));
  }

  getCached(tokenName: string): Variable | null {
    if (!this.enableBind) return null;
    return this.resolvedCache.get(tokenName) ?? null;
  }

  getEffectiveScale(targetFrame?: BaseNode | null): "4k" | "1k" {
    if (this.scaleMode === "4k" || this.scaleMode === "1k") {
      return this.scaleMode;
    }
    // Check inherited explicit mode on parent chain if "inherit"
    if (targetFrame && this.semCommonColl && this.mode1kId) {
      let cur: BaseNode | null = targetFrame;
      while (cur && "explicitVariableModes" in cur) {
        const exp = (cur as ExplicitVariableModesMixin).explicitVariableModes;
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

  applyScaleMode(rootFrame: FrameNode, scaleMode: ScaleMode): void {
    if (!this.semCommonColl) return;
    if (scaleMode === "inherit") {
      try {
        rootFrame.clearExplicitVariableModeForCollection(this.semCommonColl);
      } catch {}
      return;
    }
    const targetModeId = scaleMode === "1k" ? this.mode1kId : this.mode4kId;
    if (targetModeId) {
      try {
        rootFrame.setExplicitVariableModeForCollection(this.semCommonColl, targetModeId);
      } catch {}
    }
  }

  getFallbackFloat(tokenName: string, effScale: "4k" | "1k"): number {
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

  getFallbackColor(tokenName: string): RgbaColor {
    const spec = TOKEN_REGISTRY[tokenName];
    if (spec && spec.val4k && typeof spec.val4k === "object" && "r" in spec.val4k) {
      return {
        r: spec.val4k.r,
        g: spec.val4k.g,
        b: spec.val4k.b,
        a: spec.val4k.a ?? 1
      };
    }
    return { r: 1, g: 1, b: 1, a: 1 };
  }

  private resolveColorVariable(v: Variable, depth = 0): RgbaColor | null {
    if (depth > 15) return null;
    const modeId = this.collDefaultModeById.get(v.variableCollectionId) || Object.keys(v.valuesByMode)[0];
    const val: any = modeId ? v.valuesByMode[modeId] : undefined;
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
      return { r: base.r, g: base.g, b: base.b, a: Math.round(base.a * factor * 1000) / 1000 };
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

  async getResolvedColorCss(tokenName: string): Promise<string> {
    const v = await this.resolve(tokenName);
    const c = (v ? this.resolveColorVariable(v) : null) || this.getFallbackColor(tokenName);
    const r = Math.round(c.r * 255);
    const g = Math.round(c.g * 255);
    const b = Math.round(c.b * 255);
    const a = Math.round(c.a * 1000) / 1000;
    return `rgba(${r}, ${g}, ${b}, ${a})`;
  }

  async makeSolidPaint(tokenName: string, opacityOverride?: number): Promise<SolidPaint> {
    const fb = this.getFallbackColor(tokenName);
    const v = await this.resolve(tokenName);
    const basePaint: SolidPaint = {
      type: "SOLID",
      color: { r: fb.r, g: fb.g, b: fb.b },
      opacity: opacityOverride !== undefined ? opacityOverride : fb.a
    };
    if (!v) return basePaint;
    // Reset paint opacity to 1 (unless explicit opacityOverride) to prevent double transparency with variable's own alpha
    const cleanPaint: SolidPaint = {
      type: "SOLID",
      color: { r: fb.r, g: fb.g, b: fb.b },
      opacity: opacityOverride !== undefined ? opacityOverride : 1
    };
    return figma.variables.setBoundVariableForPaint(cleanPaint, "color", v);
  }

  private async makeLinearGradientPaint(
    startTokenName: string,
    endTokenName: string,
    gradientTransform: Transform,
    opacity = 1
  ): Promise<GradientPaint> {
    const fbStart = this.getFallbackColor(startTokenName);
    const fbEnd = this.getFallbackColor(endTokenName);
    const [vStart, vEnd] = await Promise.all([
      this.resolve(startTokenName),
      this.resolve(endTokenName)
    ]);

    const stop0: ColorStop = vStart
      ? {
          position: 0,
          color: { r: fbStart.r, g: fbStart.g, b: fbStart.b, a: fbStart.a },
          boundVariables: { color: { type: "VARIABLE_ALIAS", id: vStart.id } }
        }
      : {
          position: 0,
          color: { r: fbStart.r, g: fbStart.g, b: fbStart.b, a: fbStart.a }
        };

    const stop1: ColorStop = vEnd
      ? {
          position: 1,
          color: { r: fbEnd.r, g: fbEnd.g, b: fbEnd.b, a: fbEnd.a },
          boundVariables: { color: { type: "VARIABLE_ALIAS", id: vEnd.id } }
        }
      : {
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

  async makeVerticalGradientPaint(
    topTokenName: string,
    bottomTokenName: string
  ): Promise<GradientPaint> {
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

  async makeHorizontalGradientPaint(
    rightTokenName: string,
    leftTokenName: string
  ): Promise<GradientPaint> {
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

  async makeDiagonalGradientPaint(
    startTokenName: string,
    endTokenName: string,
    opacity = 1
  ): Promise<GradientPaint> {
    return this.makeLinearGradientPaint(
      startTokenName,
      endTokenName,
      [
        [0.5005945, 0.5005945, -0.0005945],
        [-0.4921728, 0.4921728, 0.4994155]
      ],
      opacity
    );
  }

  async makeCenterHighlightGradientPaint(
    edgeTokenName: string,
    centerTokenName: string
  ): Promise<GradientPaint> {
    const fbEdge = this.getFallbackColor(edgeTokenName);
    const fbCenter = this.getFallbackColor(centerTokenName);
    const [vEdge, vCenter] = await Promise.all([
      this.resolve(edgeTokenName),
      this.resolve(centerTokenName)
    ]);

    const makeStop = (position: number, fb: RgbaColor, v: Variable | null): ColorStop =>
      v
        ? {
            position,
            color: { r: fb.r, g: fb.g, b: fb.b, a: fb.a },
            boundVariables: { color: { type: "VARIABLE_ALIAS", id: v.id } }
          }
        : {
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

  async bindField(
    node: SceneNode,
    field: VariableBindableNodeField,
    tokenName: string
  ): Promise<void> {
    const v = await this.resolve(tokenName);
    if (!v) return;
    try {
      node.setBoundVariable(field, v);
    } catch {}
  }

  async bindTextStyleProps(
    textNode: TextNode,
    sizeToken: string,
    weightToken: string,
    familyToken = "font/family/base"
  ): Promise<void> {
    const [vFam, vSize, vWeight] = await Promise.all([
      this.resolve(familyToken),
      this.resolve(sizeToken),
      this.resolve(weightToken)
    ]);
    try {
      if (vFam) textNode.setBoundVariable("fontFamily", vFam);
    } catch {}
    try {
      if (vSize) textNode.setBoundVariable("fontSize", vSize);
    } catch {}
    try {
      if (vWeight) textNode.setBoundVariable("fontWeight", vWeight);
    } catch {}
  }
}
