import { describe, expect, it } from "vitest";
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { Drawer, DrawerContent } from "./drawer";

describe("DrawerContent", () => {
  it("初期状態が open=true の場合、DrawerContent が表示される", () => {
    render(
      <Drawer open={true}>
        <DrawerContent>ドロワーの中身</DrawerContent>
      </Drawer>
    );
    expect(screen.getByText("ドロワーの中身")).toBeInTheDocument();
  });

  it("初期状態が open=false の場合、DrawerContent が表示されない", () => {
    render(
      <Drawer open={false}>
        <DrawerContent>ドロワーの中身</DrawerContent>
      </Drawer>
    );
    expect(screen.queryByText("ドロワーの中身")).not.toBeInTheDocument();
  });
});
