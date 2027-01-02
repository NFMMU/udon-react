import { describe, expect, it, beforeEach, afterEach } from "vitest";
import "@testing-library/jest-dom";
import { render, screen, fireEvent } from "@testing-library/react";
import React from "react";
import { Dialog, DialogContent, DialogClose, DialogTrigger } from "./dialog";
import { Drawer, DrawerContent } from "./drawer";
import { Modal } from "./feedback";

// テスト用：T の開く要求を拒否するかどうか。テスト間で状態が漏れないよう afterEach でリセットする。
let shouldRejectT = false;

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

    fireEvent.click(screen.getByRole("button", { name: "閉じる" }));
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

describe("Modal 経由のフォーカス復帰", () => {
  function TestModalDialog() {
    const [open, setOpen] = React.useState(false);
    return (
      <>
        <button type="button" data-testid="trigger" onClick={() => setOpen(true)}>
          開く
        </button>
        <Modal open={open} title="確認" onCancel={() => setOpen(false)}>
          削除しますか？
        </Modal>
      </>
    );
  }

  it("Modal を閉じたときフォーカスが起動ボタンに戻る", () => {
    render(<TestModalDialog />);
    const trigger = screen.getByTestId("trigger");
    trigger.focus();
    expect(document.activeElement).toBe(trigger);

    fireEvent.click(trigger);
    expect(screen.getByRole("dialog")).toBeInTheDocument();

    fireEvent.click(screen.getByText("取消"));
    expect(document.activeElement).toBe(trigger);
  });

  function TestModalDialogWithAutoFocus() {
    const [open, setOpen] = React.useState(false);
    return (
      <>
        <button type="button" data-testid="trigger" onClick={() => setOpen(true)}>
          開く
        </button>
        <Modal open={open} title="確認" onCancel={() => setOpen(false)}>
          <input data-testid="auto-focus-input" autoFocus />
        </Modal>
      </>
    );
  }

  it("autoFocus 子がある Modal を閉じたときもフォーカスが起動ボタンに戻る", () => {
    render(<TestModalDialogWithAutoFocus />);
    const trigger = screen.getByTestId("trigger");
    trigger.focus();
    expect(document.activeElement).toBe(trigger);

    fireEvent.click(trigger);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    const input = screen.getByTestId("auto-focus-input");
    expect(document.activeElement).toBe(input);

    fireEvent.click(screen.getByText("取消"));
    expect(document.activeElement).toBe(trigger);
  });
});

describe("常時マウント Dialog のフォーカス復帰", () => {
  function TestExternalDialog() {
    const [open, setOpen] = React.useState(false);
    return (
      <>
        <button type="button" data-testid="trigger" onClick={() => setOpen(true)}>
          開く
        </button>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent onClose={() => setOpen(false)}>
            <input data-testid="auto-focus-input" autoFocus />
            <DialogClose>閉じる</DialogClose>
          </DialogContent>
        </Dialog>
      </>
    );
  }

  it("autoFocus 子がある常時マウント Dialog でも閉じたら起動ボタンに戻る", () => {
    render(<TestExternalDialog />);
    const trigger = screen.getByTestId("trigger");
    trigger.focus();
    expect(document.activeElement).toBe(trigger);

    fireEvent.click(trigger);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    const input = screen.getByTestId("auto-focus-input");
    expect(document.activeElement).toBe(input);

    fireEvent.click(screen.getByRole("button", { name: "閉じる" }));
    expect(document.activeElement).toBe(trigger);
  });
});

describe("入れ子ダイアログ", () => {
  function TestNestedDialog() {
    const [parentOpen, setParentOpen] = React.useState(false);
    const [childOpen, setChildOpen] = React.useState(false);
    return (
      <>
        <button type="button" data-testid="parent-trigger" onClick={() => setParentOpen(true)}>
          親を開く
        </button>
        <Dialog open={parentOpen} onOpenChange={setParentOpen}>
          <DialogContent onClose={() => setParentOpen(false)}>
            <input data-testid="parent-input" />
            <button type="button" data-testid="open-child" onClick={() => setChildOpen(true)}>
              子を開く
            </button>
            <Dialog open={childOpen} onOpenChange={setChildOpen}>
              <DialogContent onClose={() => setChildOpen(false)}>
                <input data-testid="child-input" />
                <DialogClose>子を閉じる</DialogClose>
              </DialogContent>
            </Dialog>
          </DialogContent>
        </Dialog>
      </>
    );
  }

  // jsdom では offsetParent が null になるため、フォーカス可能要素として
  // 認識されるようテスト内でモックする。
  let originalOffsetParentDescriptor: PropertyDescriptor | undefined;
  beforeEach(() => {
    originalOffsetParentDescriptor = Object.getOwnPropertyDescriptor(
      HTMLElement.prototype,
      "offsetParent",
    );
    Object.defineProperty(HTMLElement.prototype, "offsetParent", {
      get: function () {
        return document.body as HTMLElement;
      },
      configurable: true,
    });
  });
  afterEach(() => {
    if (originalOffsetParentDescriptor) {
      Object.defineProperty(HTMLElement.prototype, "offsetParent", originalOffsetParentDescriptor);
    } else {
      delete (HTMLElement.prototype as any).offsetParent;
    }
  });

  it("子を Escape で閉じても親は開いたまま", () => {
    render(<TestNestedDialog />);
    fireEvent.click(screen.getByTestId("parent-trigger"));
    fireEvent.click(screen.getByTestId("open-child"));
    expect(screen.getByTestId("child-input")).toBeInTheDocument();

    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByTestId("child-input")).not.toBeInTheDocument();
    expect(screen.getByTestId("parent-input")).toBeInTheDocument();
  });

  it("子を閉じた後、親の Tab 操作で parent-input にフォーカスが移る", () => {
    render(<TestNestedDialog />);
    fireEvent.click(screen.getByTestId("parent-trigger"));
    fireEvent.click(screen.getByTestId("open-child"));
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByTestId("child-input")).not.toBeInTheDocument();

    const dialogs = screen.getAllByRole("dialog");
    const parentDialog = dialogs[0];
    parentDialog.focus();
    expect(document.activeElement).toBe(parentDialog);

    fireEvent.keyDown(document, { key: "Tab" });
    expect(document.activeElement).toBe(screen.getByTestId("parent-input"));
  });

  it("子を閉じた後、親の Shift+Tab 操作で open-child にフォーカスが移る", () => {
    render(<TestNestedDialog />);
    fireEvent.click(screen.getByTestId("parent-trigger"));
    fireEvent.click(screen.getByTestId("open-child"));
    fireEvent.keyDown(document, { key: "Escape" });

    const dialogs = screen.getAllByRole("dialog");
    const parentDialog = dialogs[0];
    parentDialog.focus();

    fireEvent.keyDown(document, { key: "Tab", shiftKey: true });
    expect(document.activeElement).toBe(screen.getByTestId("open-child"));
  });
});

describe("兄弟ダイアログ", () => {
  function TestSiblingDialogs() {
    const [openA, setOpenA] = React.useState(false);
    const [openB, setOpenB] = React.useState(false);
    return (
      <>
        <button type="button" data-testid="open-a" onClick={() => setOpenA(true)}>
          Aを開く
        </button>
        <button type="button" data-testid="open-b" onClick={() => setOpenB(true)}>
          Bを開く
        </button>
        <Dialog open={openA} onOpenChange={setOpenA}>
          <DialogContent onClose={() => setOpenA(false)}>
            <input data-testid="dialog-a-input" />
            <DialogClose>閉じるA</DialogClose>
          </DialogContent>
        </Dialog>
        <Dialog open={openB} onOpenChange={setOpenB}>
          <DialogContent onClose={() => setOpenB(false)}>
            <input data-testid="dialog-b-input" />
            <DialogClose>閉じるB</DialogClose>
          </DialogContent>
        </Dialog>
      </>
    );
  }

  // jsdom では offsetParent が null になるため、フォーカス可能要素として
  // 認識されるようテスト内でモックする。
  let originalOffsetParentDescriptor: PropertyDescriptor | undefined;
  beforeEach(() => {
    originalOffsetParentDescriptor = Object.getOwnPropertyDescriptor(
      HTMLElement.prototype,
      "offsetParent",
    );
    Object.defineProperty(HTMLElement.prototype, "offsetParent", {
      get: function () {
        return document.body as HTMLElement;
      },
      configurable: true,
    });
  });
  afterEach(() => {
    if (originalOffsetParentDescriptor) {
      Object.defineProperty(HTMLElement.prototype, "offsetParent", originalOffsetParentDescriptor);
    } else {
      delete (HTMLElement.prototype as any).offsetParent;
    }
  });

  it("フォーカス lost 時に Escape は最前面のダイアログだけを閉じる", () => {
    render(<TestSiblingDialogs />);
    fireEvent.click(screen.getByTestId("open-a"));
    fireEvent.click(screen.getByTestId("open-b"));
    expect(screen.getByTestId("dialog-a-input")).toBeInTheDocument();
    expect(screen.getByTestId("dialog-b-input")).toBeInTheDocument();

    // フォーカスを body に移す（フォーカス lost 状態）
    document.body.tabIndex = -1;
    document.body.focus();
    expect(document.activeElement).toBe(document.body);

    // 最前面（後から開いた B）だけが閉じ、背面の A は開いたまま
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByTestId("dialog-b-input")).not.toBeInTheDocument();
    expect(screen.getByTestId("dialog-a-input")).toBeInTheDocument();
  });

  it("フォーカス lost 時に Tab は背面にフォーカスを移さない", () => {
    render(<TestSiblingDialogs />);
    fireEvent.click(screen.getByTestId("open-a"));
    fireEvent.click(screen.getByTestId("open-b"));

    document.body.tabIndex = -1;
    document.body.focus();
    expect(document.activeElement).toBe(document.body);

    // Tab は最前面のダイアログだけが処理し、背面にはフォーカスを移さない
    fireEvent.keyDown(document, { key: "Tab" });
    expect(document.activeElement).toBe(screen.getByTestId("dialog-b-input"));
    expect(document.activeElement).not.toBe(screen.getByTestId("dialog-a-input"));
  });
});

describe("退出中のダイアログを最前面判定から除外", () => {
  function TestDrawerAndDialog() {
    const [drawerOpen, setDrawerOpen] = React.useState(false);
    const [dialogOpen, setDialogOpen] = React.useState(false);
    return (
      <>
        <button type="button" data-testid="open-drawer" onClick={() => setDrawerOpen(true)}>
          ドロワーを開く
        </button>
        <button type="button" data-testid="open-dialog" onClick={() => setDialogOpen(true)}>
          ダイアログを開く
        </button>
        <Drawer open={drawerOpen} onOpenChange={setDrawerOpen}>
          <DrawerContent onClose={() => setDrawerOpen(false)}>
            <input data-testid="drawer-input" />
            <button type="button" data-testid="close-drawer" onClick={() => setDrawerOpen(false)}>
              閉じる
            </button>
          </DrawerContent>
        </Drawer>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent onClose={() => setDialogOpen(false)}>
            <input data-testid="dialog-input" />
            <DialogClose>閉じる</DialogClose>
          </DialogContent>
        </Dialog>
      </>
    );
  }

  // DOM 順で Dialog → Drawer（Drawer がDOM上の最後の候補）の構成。
  // 退出中の Drawer を最前面判定から除外するフィルターの有無を検証するためのフィクスチャ。
  function TestDialogBeforeDrawer() {
    const [dialogOpen, setDialogOpen] = React.useState(false);
    const [drawerOpen, setDrawerOpen] = React.useState(false);
    return (
      <>
        <button type="button" data-testid="open-dialog" onClick={() => setDialogOpen(true)}>
          Dialogを開く
        </button>
        <button type="button" data-testid="open-drawer" onClick={() => setDrawerOpen(true)}>
          Drawerを開く
        </button>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent onClose={() => setDialogOpen(false)}>
            <input data-testid="dialog-input" />
            <DialogClose>閉じる</DialogClose>
          </DialogContent>
        </Dialog>
        <Drawer open={drawerOpen} onOpenChange={setDrawerOpen}>
          <DrawerContent onClose={() => setDrawerOpen(false)}>
            <input data-testid="drawer-input" />
            <button type="button" data-testid="close-drawer" onClick={() => setDrawerOpen(false)}>
              閉じる
            </button>
          </DrawerContent>
        </Drawer>
      </>
    );
  }

  // jsdom では offsetParent が null になるため、フォーカス可能要素として
  // 認識されるようテスト内でモックする。
  let originalOffsetParentDescriptor: PropertyDescriptor | undefined;
  beforeEach(() => {
    originalOffsetParentDescriptor = Object.getOwnPropertyDescriptor(
      HTMLElement.prototype,
      "offsetParent",
    );
    Object.defineProperty(HTMLElement.prototype, "offsetParent", {
      get: function () {
        return document.body as HTMLElement;
      },
      configurable: true,
    });
  });
  afterEach(() => {
    if (originalOffsetParentDescriptor) {
      Object.defineProperty(HTMLElement.prototype, "offsetParent", originalOffsetParentDescriptor);
    } else {
      delete (HTMLElement.prototype as any).offsetParent;
    }
  });

  it("退出中のドロワーは Escape の最前面判定から除外され、後から開いたダイアログだけが閉じる", () => {
    render(<TestDrawerAndDialog />);

    // ドロワーを開く
    fireEvent.click(screen.getByTestId("open-drawer"));
    expect(screen.getByTestId("drawer-input")).toBeInTheDocument();

    // ドロワーを閉じる（300ms の退場アニメーション中、DOM には残る）
    fireEvent.click(screen.getByTestId("close-drawer"));
    expect(screen.getByTestId("drawer-input")).toBeInTheDocument();

    // ダイアログを開く（DOM で後にレンダーされる＝最上位に重なる）
    fireEvent.click(screen.getByTestId("open-dialog"));
    expect(screen.getByTestId("dialog-input")).toBeInTheDocument();

    // フォーカス lost
    document.body.tabIndex = -1;
    document.body.focus();
    expect(document.activeElement).toBe(document.body);

    // 最前面のダイアログだけが Escape を処理し、退出中のドロワーは閉じない
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByTestId("dialog-input")).not.toBeInTheDocument();
    expect(screen.getByTestId("drawer-input")).toBeInTheDocument();
  });

  it("退出中のドロワーは Tab のフォーカス封じ込め対象からも除外される", () => {
    render(<TestDrawerAndDialog />);

    fireEvent.click(screen.getByTestId("open-drawer"));
    fireEvent.click(screen.getByTestId("close-drawer"));
    fireEvent.click(screen.getByTestId("open-dialog"));

    document.body.tabIndex = -1;
    document.body.focus();
    expect(document.activeElement).toBe(document.body);

    // Tab は最前面のダイアログだけが処理し、退出中のドロワーにはフォーカスを移さない
    fireEvent.keyDown(document, { key: "Tab" });
    expect(document.activeElement).toBe(screen.getByTestId("dialog-input"));
    expect(document.activeElement).not.toBe(screen.getByTestId("drawer-input"));
  });

  // DOM 順で Dialog → Drawer（Drawer が退出中でDOM上の最後の候補）の構成。
  // フィルターを削除すると退出中の Drawer が lastDialog とみなされ、
  // Dialog の Escape/Tab が無視されて回帰が検出できる（CodeRabbit dialog.test.tsx:360）。
  it("DOM 順で Dialog→Drawer かつ Drawer が退出中でも、Escape は Dialog だけを閉じる", () => {
    render(<TestDialogBeforeDrawer />);

    fireEvent.click(screen.getByTestId("open-drawer"));
    expect(screen.getByTestId("drawer-input")).toBeInTheDocument();

    fireEvent.click(screen.getByTestId("close-drawer"));
    expect(screen.getByTestId("drawer-input")).toBeInTheDocument();

    fireEvent.click(screen.getByTestId("open-dialog"));
    expect(screen.getByTestId("dialog-input")).toBeInTheDocument();

    document.body.tabIndex = -1;
    document.body.focus();
    expect(document.activeElement).toBe(document.body);

    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByTestId("dialog-input")).not.toBeInTheDocument();
    expect(screen.getByTestId("drawer-input")).toBeInTheDocument();
  });

  it("DOM 順で Dialog→Drawer かつ Drawer が退出中でも、Tab は Dialog に留まる", () => {
    render(<TestDialogBeforeDrawer />);

    fireEvent.click(screen.getByTestId("open-drawer"));
    fireEvent.click(screen.getByTestId("close-drawer"));
    fireEvent.click(screen.getByTestId("open-dialog"));

    document.body.tabIndex = -1;
    document.body.focus();
    expect(document.activeElement).toBe(document.body);

    fireEvent.keyDown(document, { key: "Tab" });
    expect(document.activeElement).toBe(screen.getByTestId("dialog-input"));
    expect(document.activeElement).not.toBe(screen.getByTestId("drawer-input"));
  });
});

describe("拒否された開く要求の起動元", () => {
  function TestRejectedLaunchSource() {
    const [open, setOpen] = React.useState(false);
    // 拒否フラグは ref で管理し、イベントハンドラ内で同期的に判定できるようにする（React の状態更新は非同期のため）。
    const rejectTRef = React.useRef(false);
    // Dialog の内部ハンドラを通す：T の open=true はここで拒否され、launchSourceRef には T が記録される。
    const handleOpenChange = (next: boolean) => {
      if (next && rejectTRef.current) return;
      setOpen(next);
    };
    return (
      <>
        <Dialog open={open} onOpenChange={handleOpenChange}>
          <DialogTrigger
            data-testid="open-t"
            onClick={(e) => {
              // DialogTrigger の内部ハンドラ（onOpenChange(true)）が呼ばれる前に拒否フラグを設定し、
              // 内部ハンドラ経由で拒否される。拒否済みの起動元として T が launchSourceRef に記録される。
              rejectTRef.current = true;
            }}
          >
            Tを開く（拒否）
          </DialogTrigger>
          <DialogTrigger
            data-testid="open-b"
            onClick={(e) => {
              rejectTRef.current = false;
            }}
          >
            Bを開く
          </DialogTrigger>
          <DialogContent onClose={() => setOpen(false)}>
            <input data-testid="dialog-input" />
            <DialogClose>閉じる</DialogClose>
          </DialogContent>
        </Dialog>
      </>
    );
  }

  it("拒否後のオープンで、拒否元ではなく新しいトリガーにフォーカスが戻る", () => {
    render(<TestRejectedLaunchSource />);

    // T からの open=true は Dialog のハンドラで拒否され、ダイアログは開かない。
    // launchSourceRef には open-t が記録される（拒否済みの起動元が残る回帰の検証対象）。
    const openT = screen.getByTestId("open-t");
    openT.focus();
    fireEvent.click(openT);
    expect(screen.queryByTestId("dialog-input")).not.toBeInTheDocument();

    // B から open=true。jsdom ではクリックだけではフォーカスが移らないため、
    // 明示的に focus() する。
    const openB = screen.getByTestId("open-b");
    openB.focus();
    fireEvent.click(openB);
    expect(screen.getByTestId("dialog-input")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "閉じる" }));
    // 拒否元の open-t ではなく、新しいトリガー open-b にフォーカスが戻る。
    expect(document.activeElement).toBe(screen.getByTestId("open-b"));
  });
});

describe("承認された開く要求のフォーカス復帰", () => {
  // Dialog の内部ハンドラ（handleOpenChange）内でフォーカスを移動するケース。
  // 承認時に親がフォーカスを移動先に移しても、元の起動トリガー（launchSource）が保持されることを検証する。
  function TestApprovedWithFocusMoveInHandler() {
    const [open, setOpen] = React.useState(false);
    const focusTargetRef = React.useRef<HTMLButtonElement>(null);
    const handleOpenChange = (next: boolean) => {
      if (next) {
        focusTargetRef.current?.focus();
      }
      setOpen(next);
    };
    return (
      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogTrigger data-testid="trigger-a">Aを開く</DialogTrigger>
        <DialogTrigger data-testid="trigger-b">Bを開く（フォーカス移動あり）</DialogTrigger>
        <button type="button" data-testid="focus-target" ref={focusTargetRef}>
          フォーカス移動先
        </button>
        <DialogContent onClose={() => setOpen(false)}>
          <input data-testid="dialog-input" />
          <DialogClose>閉じる</DialogClose>
        </DialogContent>
      </Dialog>
    );
  }

  it("承認時にハンドラ内でフォーカスを移しても、元のトリガーにフォーカスが戻る", () => {
    render(<TestApprovedWithFocusMoveInHandler />);

    // A をクリックして承認される（Dialog の内部ハンドラを通る）。
    const triggerA = screen.getByTestId("trigger-a");
    triggerA.focus();
    fireEvent.click(triggerA);
    expect(screen.getByTestId("dialog-input")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "閉じる" }));
    expect(document.activeElement).toBe(screen.getByTestId("trigger-a"));

    // B をクリックして承認される。ハンドラ内でフォーカスを移動先に移す。
    const triggerB = screen.getByTestId("trigger-b");
    triggerB.focus();
    fireEvent.click(triggerB);
    expect(screen.getByTestId("dialog-input")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "閉じる" }));
    // ハンドラ内でフォーカスを移動しても、元のトリガー trigger-b にフォーカスが戻る。
    expect(document.activeElement).toBe(screen.getByTestId("trigger-b"));
  });

  // ダイアログが開いた後に親がフォーカスを移動するケース。
  function TestApprovedWithFocusMoveAfterOpen() {
    const [open, setOpen] = React.useState(false);
    const handleOpenChange = (next: boolean) => {
      setOpen(next);
    };
    return (
      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogTrigger data-testid="trigger-a">Aを開く</DialogTrigger>
        <DialogTrigger data-testid="trigger-b">Bを開く（フォーカス移動あり）</DialogTrigger>
        <button type="button" data-testid="focus-target">
          フォーカス移動先
        </button>
        <DialogContent onClose={() => setOpen(false)}>
          <input data-testid="dialog-input" />
          <DialogClose>閉じる</DialogClose>
        </DialogContent>
      </Dialog>
    );
  }

  it("承認後に親がフォーカスを移した場合でも、元のトリガーにフォーカスが戻る", () => {
    render(<TestApprovedWithFocusMoveAfterOpen />);

    // A をクリックして承認される（Dialog の内部ハンドラを通る）。
    const triggerA = screen.getByTestId("trigger-a");
    triggerA.focus();
    fireEvent.click(triggerA);
    expect(screen.getByTestId("dialog-input")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "閉じる" }));
    expect(document.activeElement).toBe(screen.getByTestId("trigger-a"));

    // B をクリックして承認される。ダイアログが開いた後、親がフォーカスを移動先に移す。
    const triggerB = screen.getByTestId("trigger-b");
    triggerB.focus();
    fireEvent.click(triggerB);
    expect(screen.getByTestId("dialog-input")).toBeInTheDocument();

    screen.getByTestId("focus-target").focus();

    fireEvent.click(screen.getByRole("button", { name: "閉じる" }));
    // 親がフォーカスを移動させても、元のトリガー trigger-b にフォーカスが戻る。
    expect(document.activeElement).toBe(screen.getByTestId("trigger-b"));
  });
});

describe("直接オープン時のフォーカス復帰", () => {
  function TestDirectOpen() {
    const [open, setOpen] = React.useState(false);
    return (
      <>
        <button type="button" data-testid="trigger-b" onClick={() => setOpen(true)}>
          Bを開く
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

  it("body がアクティブな状態で親が直接 open=true でも、以前のフォーカス要素に戻る", () => {
    render(<TestDirectOpen />);

    const triggerB = screen.getByTestId("trigger-b");
    triggerB.focus();
    expect(document.activeElement).toBe(triggerB);

    // 背景クリックで document.activeElement が body になる（jsdom では body に tabIndex が必要）。
    document.body.tabIndex = -1;
    document.body.focus();
    expect(document.activeElement).toBe(document.body);

    // 親が直接 open=true（Dialog の内部ハンドラを通さない）。
    // activeElement が body のため launchSourceRef には保存されず、
    // フォールバックの previousActiveElement（trigger-b）が復帰先となる。
    fireEvent.click(triggerB);
    expect(screen.getByTestId("dialog-input")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "閉じる" }));
    // body ではなく trigger-b にフォーカスが戻る。
    expect(document.activeElement).toBe(triggerB);
  });

  function TestRejectedDirectOpen() {
    const [open, setOpen] = React.useState(false);
    const handleOpenChange = (next: boolean) => {
      if (next && shouldRejectT) return;
      setOpen(next);
    };
    return (
      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogTrigger data-testid="trigger-t">Tを開く（拒否）</DialogTrigger>
        <button type="button" data-testid="trigger-b" onClick={() => {
          shouldRejectT = false;
          // B は親から直接 open=true（Dialog の内部ハンドラを通さない）。
          setOpen(true);
        }}>
          Bを開く（直接）
        </button>
        <DialogContent onClose={() => setOpen(false)}>
          <input data-testid="dialog-input" />
          <DialogClose>閉じる</DialogClose>
        </DialogContent>
      </Dialog>
    );
  }

  it("拒否後の直接オープンで、拒否元ではなく新しいトリガーにフォーカスが戻る", () => {
    render(<TestRejectedDirectOpen />);

    // T からの open=true は DialogTrigger を通して Dialog のハンドラで拒否され、ダイアログは開かない。
    // 拒否フラグは要求前に有効にする。
    shouldRejectT = true;
    const triggerT = screen.getByTestId("trigger-t");
    triggerT.focus();
    fireEvent.click(triggerT);
    expect(screen.queryByTestId("dialog-input")).not.toBeInTheDocument();

    // B にフォーカスして親が直接 open=true。
    const triggerB = screen.getByTestId("trigger-b");
    triggerB.focus();
    fireEvent.click(triggerB);
    expect(screen.getByTestId("dialog-input")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "閉じる" }));
    // 拒否元の trigger-t ではなく、新しいトリガー trigger-b にフォーカスが戻る。
    expect(document.activeElement).toBe(triggerB);
  });
});

afterEach(() => {
  shouldRejectT = false;
});
