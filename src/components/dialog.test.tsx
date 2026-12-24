import { describe, expect, it } from "vitest";
import "@testing-library/jest-dom";
import { render, screen, fireEvent } from "@testing-library/react";
import React from "react";
import { Dialog, DialogContent, DialogClose } from "./dialog";

function TestDialog() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <button type="button" data-testid="trigger" onClick={() => setOpen(true)}>
        開く
      </button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent onClose={() => setOpen(false)}>
          <input data-testid="dialog-input" />
          <DialogClose>閉じる</DialogClose>
        </DialogContent>
      </Dialog>
    </>
  );
}

describe("Dialog focus restoration", () => {
  it("フォーカスを起動要素に戻す", () => {
    render(<TestDialog />);
    const trigger = screen.getByTestId("trigger");
    trigger.focus();
    expect(document.activeElement).toBe(trigger);

    fireEvent.click(trigger);
    expect(document.activeElement).not.toBe(trigger);

    fireEvent.click(screen.getByText("閉じる"));
    expect(document.activeElement).toBe(trigger);
  });

  it("Escape キーで閉じたときもフォーカスを起動要素に戻す", () => {
    render(<TestDialog />);
    const trigger = screen.getByTestId("trigger");
    trigger.focus();

    fireEvent.click(trigger);
    expect(document.activeElement).not.toBe(trigger);

    fireEvent.keyDown(document, { key: "Escape" });
    expect(document.activeElement).toBe(trigger);
  });

  it("ダイアログが閉じられたときもフォーカスを起動要素に戻す", () => {
    render(<TestDialog />);
    const trigger = screen.getByTestId("trigger");
    trigger.focus();

    fireEvent.click(trigger);
    expect(document.activeElement).not.toBe(trigger);

    fireEvent.keyDown(document, { key: "Escape" });
    expect(document.activeElement).toBe(trigger);
  });

  it("コンポーネントがアンマウントされたときもエラーなくフォーカス復旧を試みる", () => {
    const { unmount } = render(<TestDialog />);
    const trigger = screen.getByTestId("trigger");
    trigger.focus();

    fireEvent.click(trigger);
    expect(document.activeElement).not.toBe(trigger);

    // アンマウント時にエラーが発生しないことを確認。
    // トリガー要素も削除されるため、フォーカスは body に戻る。
    expect(() => unmount()).not.toThrow();
    expect(document.activeElement).toBe(document.body);
  });
});
