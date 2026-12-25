import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { Icon } from "./icon";

describe("Icon transform", () => {
  it("skewX(30) は CSS 変換時に skewX(30deg) になる（小文字化後の比較バグ修正）", () => {
    const { container } = render(<Icon name="検索" transform="skewX(30)" />);
    const svg = container.querySelector("svg");
    expect(svg).not.toBeNull();
    expect(svg!.getAttribute("style")).toContain("skewX(30deg)");
  });

  it("skewY(-45) も deg を付与する", () => {
    const { container } = render(<Icon name="検索" transform="skewY(-45)" />);
    const svg = container.querySelector("svg");
    expect(svg).not.toBeNull();
    expect(svg!.getAttribute("style")).toContain("skewY(-45deg)");
  });

  it("rotate(90) は従来通り deg を付与する", () => {
    const { container } = render(<Icon name="検索" transform="rotate(90)" />);
    const svg = container.querySelector("svg");
    expect(svg).not.toBeNull();
    expect(svg!.getAttribute("style")).toContain("rotate(90deg)");
  });
});
