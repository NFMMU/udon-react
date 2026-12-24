import { describe, expect, it } from "vitest";
import { formatTick } from "./chart";

describe("formatTick", () => {
  it("0.2 の目盛りは 0 を返さず 0.2 を表示する", () => {
    expect(formatTick(0.2)).toBe("0.2");
  });

  it("0.15 は浮動小数点誤差を除去して 0.15 を表示する", () => {
    expect(formatTick(0.15)).toBe("0.15");
  });

  it("1e-10 は極小値として指数表記 1e-10 を返し 0 にならない", () => {
    expect(formatTick(1e-10)).toBe("1e-10");
  });

  it("1.1e-10 は有効桁数を保持して 1.1e-10 を返す", () => {
    expect(formatTick(1.1e-10)).toBe("1.1e-10");
  });

  it("1e-11 は 0 にならず 1e-11 を返す", () => {
    expect(formatTick(1e-11)).toBe("1e-11");
  });

  it("1e-6 は閾値未満ではないため固定小数点 0.000001 を返す", () => {
    expect(formatTick(1e-6)).toBe("0.000001");
  });

  it("0 は 0 を返す", () => {
    expect(formatTick(0)).toBe("0");
  });

  it("負の極小値 -1e-10 は -1e-10 を返す", () => {
    expect(formatTick(-1e-10)).toBe("-1e-10");
  });

  it("Infinity は Infinity を返す", () => {
    expect(formatTick(Infinity)).toBe("Infinity");
  });

  it("普通の値は末尾の不要なゼロを削って返す", () => {
    expect(formatTick(1)).toBe("1");
    expect(formatTick(100)).toBe("100");
    expect(formatTick(0.05)).toBe("0.05");
  });

  it("大きな値は指数表記の不要なゼロを削って返す（1e21 → 1e+21）", () => {
    expect(formatTick(1e21)).toBe("1e+21");
    expect(formatTick(1.23e21)).toBe("1.23e+21");
    expect(formatTick(1e15)).toBe("1e+15");
    expect(formatTick(-1e21)).toBe("-1e+21");
    expect(formatTick(1e-6)).toBe("0.000001");
  });
});
