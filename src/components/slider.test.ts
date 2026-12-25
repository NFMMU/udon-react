import { describe, expect, it } from "vitest";
import { snapValue, clampValue, roundToPrecision } from "./slider";

describe("snapValue", () => {
  it("min=0, max=10, step=3 で End は 9 を返す", () => {
    expect(snapValue(10, 0, 10, 3)).toBe(9);
  });

  it("min=0, max=10, step=3 でトラック右端クリック（クランプ後 10）は 9 を返す", () => {
    expect(snapValue(clampValue(20, 0, 10), 0, 10, 3)).toBe(9);
  });

  it("min=0, max=0.4, step=0.1 で End は 0.4 を返す", () => {
    expect(snapValue(0.4, 0, 0.4, 0.1)).toBe(0.4);
  });

  it("min=0, max=0.4, step=0.1 で 0.2 から ArrowRight は 0.3 を返す", () => {
    expect(snapValue(roundToPrecision(0.2 + 0.1, 0.1, 0), 0, 0.4, 0.1)).toBe(0.3);
  });

  it("min=0, max=0.4, step=0.1 で 0.3 は浮動小数点誤差に影響されず 0.3 を返す", () => {
    expect(snapValue(0.3, 0, 0.4, 0.1)).toBe(0.3);
  });

  it("min=0, max=0.7, step=0.3 で End は 0.6 を返す（max は刻み値にない）", () => {
    expect(snapValue(0.7, 0, 0.7, 0.3)).toBe(0.6);
  });

  it("min=0, max=0.7, step=0.3 で 0.6 から ArrowRight は 0.6 を返す（減算後の浮動小数点誤差を丸める）", () => {
    expect(snapValue(roundToPrecision(0.6 + 0.3, 0.3, 0), 0, 0.7, 0.3)).toBe(0.6);
  });

  it("min=0, max=100, step=1 で通常の整数値は正しくスナップする", () => {
    expect(snapValue(37, 0, 100, 1)).toBe(37);
    expect(snapValue(37.5, 0, 100, 1)).toBe(37);
  });

  it("clampValue は範囲外を [min, max] にクランプする", () => {
    expect(clampValue(-5, 0, 10)).toBe(0);
    expect(clampValue(15, 0, 10)).toBe(10);
    expect(clampValue(5, 0, 10)).toBe(5);
  });

  it("step=1e-160 で roundToPrecision は Infinity にならない", () => {
    expect(roundToPrecision(1e160, 1e-160, 0)).toBe(1e160);
    expect(Number.isFinite(roundToPrecision(1e160, 1e-160, 0))).toBe(true);
  });

  it("step=1e-160 で End は有限値 1 を返す", () => {
    expect(snapValue(1, 0, 1, 1e-160)).toBe(1);
    expect(Number.isFinite(snapValue(1, 0, 1, 1e-160))).toBe(true);
  });

  it("max=10 の値 50 をクランプしてから ArrowRight は 10 を返す（範囲内復帰）", () => {
    expect(
      snapValue(roundToPrecision(clampValue(50, 0, 10) + 1, 1, 0), 0, 10, 1),
    ).toBe(10);
  });

  it("max=10、step=3 でクランプ後の ArrowRight は 9 を返す", () => {
    expect(
      snapValue(roundToPrecision(clampValue(50, 0, 10) + 3, 3, 0), 0, 10, 3),
    ).toBe(9);
  });

  it("step=1e-309 で End は有限値 1 を返す（商の除算オーバーフローを処理）", () => {
    expect(snapValue(1, 0, 1, 1e-309)).toBe(1);
    expect(Number.isFinite(snapValue(1, 0, 1, 1e-309))).toBe(true);
  });

  it("step=1e-309 で snapValue は有限なクランプ値を返す", () => {
    expect(Number.isFinite(snapValue(5, 0, 1, 1e-309))).toBe(true);
    expect(snapValue(5, 0, 1, 1e-309)).toBe(1);
  });

  it("極端な範囲で End は max 以下で最大の刻み値を返す（diff オーバーフロー対策）", () => {
    expect(snapValue(9e307, -1e308, 9e307, 1e308)).toBe(0);
    expect(Number.isFinite(snapValue(9e307, -1e308, 9e307, 1e308))).toBe(true);
  });

  it("min=1e15, step=0.1 の通常値は元の結果を維持する", () => {
    // 1e15 + 0.7 の商: (1e15 + 0.7 - 1e15) / 0.1 = 0.7 / 0.1 = 7 → 刻み 7 * 0.1 = 0.7 → snapped = 1e15 + 0.7
    expect(snapValue(1e15 + 0.7, 1e15, 1e15 + 10, 0.1)).toBe(1e15 + 0.7);
  });

  // 極端な範囲：積がオーバーフローしても格子点を再構成する
  it("min=-1e308, max=1e308, step=9e307 で End は 8e307 に近い値を返す（max は刻み値にない）", () => {
    expect(snapValue(1e308, -1e308, 1e308, 9e307)).toBeCloseTo(8e307);
    expect(Number.isFinite(snapValue(1e308, -1e308, 1e308, 9e307))).toBe(true);
  });

  it("min=-1e308, max=1e308, step=1e308 で End は 1e308 を返す", () => {
    expect(snapValue(1e308, -1e308, 1e308, 1e308)).toBe(1e308);
    expect(Number.isFinite(snapValue(1e308, -1e308, 1e308, 1e308))).toBe(true);
  });

  it("min=-1.7e308, max=1.7e308, step=1e300 で Infinity を返さない", () => {
    const result = snapValue(1.7e308, -1.7e308, 1.7e308, 1e300);
    expect(Number.isFinite(result)).toBe(true);
    expect(result).not.toBe(Infinity);
    expect(result).toBeLessThanOrEqual(1.7e308);
  });

  // 修正前: min/safeStep ≈ -1.7e18 で浮動小数点丸めにより mid === lo が続き、
  // 二分探索の境界が進まず無限ループになる。
  it("min=-1.7e308, max=1.7e308, step=1e290 で End は終了して有限な格子点を返す", () => {
    const result = snapValue(1.7e308, -1.7e308, 1.7e308, 1e290);
    expect(Number.isFinite(result)).toBe(true);
    expect(result).toBeGreaterThanOrEqual(-1.7e308);
    expect(result).toBeLessThanOrEqual(1.7e308);
  });

  // 修正前: lo=19999999999999996、hi=20000000000000000、mid=hi となり、
  // mid - 1 === hi で上限が更新されず mid === lo も偽のため無限ループになる。
  it("min=-1.7e308, max=1.7e308, step=1.7e292 で上限境界停止でも終了して有限な格子点を返す", () => {
    const result = snapValue(1.7e308, -1.7e308, 1.7e308, 1.7e292);
    expect(Number.isFinite(result)).toBe(true);
    expect(result).toBeGreaterThanOrEqual(-1.7e308);
    expect(result).toBeLessThanOrEqual(1.7e308);
  });
});

describe("snapValue の浮動小数点許容誤差と上限候補（回帰テスト）", () => {
  // 商が大きい（≈1e9）とき、固定の絶対許容値だと端分 0.5 以上の値を誤って切り上げる。
  // 相対許容誤差（Number.EPSILON * |商| * 1024）により切り上げない（#5052989719）。
  it("商≈1e9 で端分 0.75 の値は切り上げない", () => {
    // 1000000000.75 / 1 = 1000000000.75 → nearest=1000000001、差=0.25。
    // 相対許容値 ≈ 2.3e-4 より大きいので丸めず、刻み値以下の 1000000000 を返す。
    expect(snapValue(1000000000.75, 0, 1000000001, 1)).toBe(1000000000);
  });

  // 0.3 / 0.1 = 2.999… は商に対する相対誤差が極小なので丸める。
  it("0.3 / 0.1 の浮動小数点誤差は丸められる", () => {
    expect(snapValue(roundToPrecision(0.3, 0.1, 0), 0, 1, 0.1)).toBe(0.3);
  });

  // k * 0.1 / 0.1 (k≈1e11) は商≈1e12 でも相対許容値が大きくなりすぎず、
  // 端分のある大きな商を誤って丸めない。
  it("k*0.1/0.1 (k≈1e11) は端分のある大きな商を誤って丸めない", () => {
    const k = 1e11;
    const raw = k * 0.1;
    const result = snapValue(raw / 0.1, 0, k, 0.1);
    expect(Number.isFinite(result)).toBe(true);
    expect(result).toBeGreaterThanOrEqual(0);
    expect(result).toBeLessThanOrEqual(k);
  });

  // 二分探索で mid === lo となったとき、hi が有効な格子点なら lo = hi して終了する
  // （#5052989724。hi を評価せずに break すると有効な上限を捨てる）。
  it("極端な範囲で mid === lo 時も hi 候補を評価して終了する", () => {
    const result = snapValue(1.7e308, -1.7e308, 1.7e308, 1e290);
    expect(Number.isFinite(result)).toBe(true);
    expect(result).toBeGreaterThanOrEqual(-1.7e308);
    expect(result).toBeLessThanOrEqual(1.7e308);
    // hi 候補を評価せずに即時終了すると 1.6999999999999993e308 になり、
    // 有効な上限候補 1.7e308 を捨ててしまう（#5052989724）。
    expect(result).toBe(1.7e308);
  });

  // 大きな商（≈1e12）でも、小数の格子点を厳密に維持すること（#5052989719）。
  // k * 0.1 は 0.1 の倍数なので、snapValue(k * 0.1, 0, k, 0.1) は k * 0.1 をそのまま返す。
  // 商は 100000000003.9999… となり、相対許容誤差で丸められるケースを検証する。
  it("大きな商でも小数の格子点を維持する", () => {
    const k = 100000000004;
    const raw = k * 0.1;
    expect(snapValue(raw, 0, k, 0.1)).toBe(raw);
  });
});
