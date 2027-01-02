"use client";

import * as React from "react";
import { cn } from "../lib/cn";

// ダイアログ間でスクロールロックを共有するための参照カウント。
// 最初のロックで元の overflow とその優先度を保存し、最後の解除でのみ復元する。
let scrollLockCount = 0;

// 現在開いているダイアログ要素の登録簿。退出中（open=false でアニメーション中に
// DOM にまだ残っている）ダイアログを最前面判定から除外するために使う。
// DialogContent の mount/unmount と open の変化で登録・削除する。
export const openDialogRegistry = new Set<HTMLElement>();

interface SavedOverflow {
  overflow: string;
  overflowX: string;
  overflowY: string;
  overflowPriority: string;
  overflowXPriority: string;
  overflowYPriority: string;
}

let savedScrollOverflow = {
  html: { overflow: "", overflowX: "", overflowY: "", overflowPriority: "", overflowXPriority: "", overflowYPriority: "" },
  body: { overflow: "", overflowX: "", overflowY: "", overflowPriority: "", overflowXPriority: "", overflowYPriority: "" },
};

function captureOverflow(el: HTMLElement): SavedOverflow {
  return {
    overflow: el.style.overflow,
    overflowX: el.style.overflowX,
    overflowY: el.style.overflowY,
    overflowPriority: el.style.getPropertyPriority("overflow"),
    overflowXPriority: el.style.getPropertyPriority("overflow-x"),
    overflowYPriority: el.style.getPropertyPriority("overflow-y"),
  };
}

function restoreOverflow(el: HTMLElement, saved: SavedOverflow) {
  el.style.setProperty("overflow", saved.overflow, saved.overflowPriority);
  el.style.setProperty("overflow-x", saved.overflowX, saved.overflowXPriority);
  el.style.setProperty("overflow-y", saved.overflowY, saved.overflowYPriority);
}

function enableScrollLock() {
  if (typeof document === "undefined") return () => {};
  const html = document.documentElement;
  const body = document.body;
  if (scrollLockCount++ === 0) {
    savedScrollOverflow = {
      html: captureOverflow(html),
      body: captureOverflow(body),
    };
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
  }
  return () => {
    if (--scrollLockCount === 0) {
      restoreOverflow(html, savedScrollOverflow.html);
      restoreOverflow(body, savedScrollOverflow.body);
    }
  };
}

const DialogContext = React.createContext<{
  open: boolean;
  onOpenChange: (open: boolean) => void;
  launchSource: React.MutableRefObject<HTMLElement | null>;
  previousActiveElement: React.MutableRefObject<HTMLElement | null>;
} | null>(null);

export function useDialog() {
  const context = React.useContext(DialogContext);
  if (!context) {
    throw new Error("useDialog must be used within a Dialog");
  }
  return context;
}

interface DialogProviderProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  launchSource: React.MutableRefObject<HTMLElement | null>;
  previousActiveElement: React.MutableRefObject<HTMLElement | null>;
  children: React.ReactNode;
}

function DialogProvider({
  open,
  onOpenChange,
  launchSource,
  previousActiveElement,
  children,
}: DialogProviderProps) {
  return (
    <DialogContext.Provider value={{ open, onOpenChange, launchSource, previousActiveElement }}>
      {children}
    </DialogContext.Provider>
  );
}

export interface DialogProps extends React.HTMLAttributes<HTMLDivElement> {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: React.ReactNode;
}

// ダイアログのキー処理で「最前面のダイアログ」を特定するための探索。
// document.activeElement を含む最も内側の role="dialog" / role="alertdialog" を返す。
// document.activeElement が body または null（フォーカス lost）の場合は、
// document 内のすべてのダイアログから dialogElement が最も内側（子ダイアログを
// 持たない）かを判定し、最前面なら dialogElement 自身を返す。
function findActiveDialog(
  dialogElement: HTMLElement | null,
): HTMLElement | null {
  if (!dialogElement) return null;
  let active: HTMLElement | null = document.activeElement as HTMLElement | null;
  while (active && active !== document.body) {
    const role = active.getAttribute("role");
    if (role === "dialog" || role === "alertdialog") break;
    active = active.parentElement;
  }
  if (!active || active === document.body) {
    // フォーカス lost: dialogElement の子孫に他のダイアログがなければ最前面とみなす。
    // openDialogRegistry に登録されている（＝現在開いている）ダイアログのみを候補とし、
    // 退出中で DOM にまだ残っているダイアログは無視する。
    const allDialogs = Array.from(
      document.querySelectorAll<HTMLElement>(
        '[role="dialog"], [role="alertdialog"]',
      ),
    ).filter((d) => openDialogRegistry.has(d));
    // 子ダイアログを持つダイアログは最前面ではない（子がキー処理を担う）。
    const hasChildDialog = allDialogs.some(
      (d) => d !== dialogElement && dialogElement.contains(d),
    );
    if (hasChildDialog) return null;
    // 兄弟ダイアログがある場合、DOM で最も後に現れる（＝最も上位に重なる）ダイアログのみを
    // 最前面とする。開いている順序を管理し、フォーカス lost 時も最前面だけがキーを処理する。
    const lastDialog = allDialogs[allDialogs.length - 1];
    if (lastDialog !== dialogElement) return null;
    return dialogElement;
  }
  return active === dialogElement ? dialogElement : null;
}

export function Dialog({ open = false, onOpenChange, children }: DialogProps) {
  // ダイアログが開く直前のフォーカス要素（起動元）を記録する。
  // onOpenChange(true) はダイアログがマウント・autoFocus 実行より前に呼ばれるため、
  // ここで document.activeElement を保存すれば autoFocus の影響を受けない。
  const launchSourceRef = React.useRef<HTMLElement | null>(null);
  // open=false→true への遷移を検知し、拒否された開く要求の launchSource が
  // 次回のフォーカス復帰先に持ち越されないようリセットするための反復用 ref（CodeRabbit dialog.tsx:197 スレッド）。
  const prevOpenRef = React.useRef(false);
  // DialogContent がアンマウントしても閉鎖中のフォーカス移動を追跡し、
  // 再オープン時の復帰先に使う（Modal パスなどで DialogContent が
  // 開いたままアンマウントされる場合に launchSource が古い値を保持しないよう）。
  const dialogPreviousActiveElement = React.useRef<HTMLElement | null>(null);

  const handleOpenChange = React.useCallback(
    (nextOpen: boolean) => {
      if (nextOpen && typeof document !== "undefined") {
        const active = document.activeElement as HTMLElement | null;
        // body や null は復帰先として不適切なので保存せず、
        // 既存の起動元もクリアして、拒否済みの起動元が持ち越されないよう防ぐ。
        if (active && active !== document.body) {
          launchSourceRef.current = active;
        } else {
          launchSourceRef.current = null;
        }
      }
      onOpenChange?.(nextOpen);
    },
    [onOpenChange],
  );

  // open=false になったら起動元を消去。DialogContent の unmount でも呼ばれるため、
  // 再オープン時に前回の起動元が持ち越されない。
  React.useEffect(() => {
    if (!open) {
      launchSourceRef.current = null;
    }
  }, [open, launchSourceRef]);

  // open=false の間は focusin でフォーカス移動を追跡し、再オープン時の復帰先に使う。
  // useLayoutEffect にすることで、autoFocus の focus()（layout phase）より前に
  // リスナーを解除でき、autoFocus された入力欄が復帰先として記録されるのを防ぐ。
  React.useLayoutEffect(() => {
    if (typeof document === "undefined") return;
    if (open) return;
    const handleFocus = (e: FocusEvent) => {
      const target = e.target as HTMLElement | null;
      // body はフォーカス復帰先として不適切なので追跡対象外とする。
      // 追跡済みの非 body 要素がフォールバックとして保持される。
      if (target && target !== document.body) {
        dialogPreviousActiveElement.current = target;
      }
    };
    document.addEventListener("focusin", handleFocus);
    return () => document.removeEventListener("focusin", handleFocus);
  }, [open]);

  // open=false 時のクリック（キャプチャフェーズ）で launchSourceRef をクリアする。
  // 拒否された開く要求で launchSourceRef に残った起動元が、次のクリックによる直接
  // オープンに持ち越されないよう無効化する（CodeRabbit dialog.tsx:204 スレッド）。
  // キャプチャフェーズなので React の合成イベント（handleOpenChange）より先に発火し、
  // handleOpenChange を経由しないクリック（親による setOpen(true) など）でもクリアされる。
  // クリック後に handleOpenChange が launchSource を再設定すれば、そちらが優先される。
  React.useEffect(() => {
    if (open) return;
    const handleClick = () => {
      launchSourceRef.current = null;
    };
    document.addEventListener("click", handleClick, { capture: true });
    return () => document.removeEventListener("click", handleClick, { capture: true });
  }, [open]);

  // Modal は open=false の間 Dialog をマウントしないため、open=true での初回レンダー
  // では handleOpenChange(true) が呼ばれず launchSourceRef が null のままになる。
  // そこで挿入エフェクト（DOM 挿入直前、autoFocus / focus() より前）で
  // document.activeElement を読み、起動ボタンを記録する。
  // この時点では「今回開く Dialog」はまだマウントされていないため、親 Dialog 内の起動ボタンも
  // 「今回開く Dialog 自身」ではない要素として記録され、閉鎖後の復帰先に使われる（#5051957694）。
  // handleOpenChange で既に保存済み（DialogTrigger 経由）の場合は上書きしない。
  // レンダー中の ref 代入は避ける（React Doctor: no-ref-current-in-render）。
  React.useInsertionEffect(() => {
    if (open && typeof document !== "undefined") {
      // open=false→true への新規遷移時で launchSourceRef が未設定の場合（handleOpenChange を
      // 経由しない直接の open=true など）にのみ、document.activeElement を起動元として記録する。
      // DialogTrigger 経由で handleOpenChange が launchSourceRef を既に保存済みの場合は上書きしない。
      // 拒否された開く要求で残った起動元が次のオープンに持ち越されないよう、
      // launchSourceRef が null のままの場合のみ新しい起動元を記録する（CodeRabbit dialog.tsx:204 スレッド）。
      if (!prevOpenRef.current && launchSourceRef.current === null) {
        const active = document.activeElement as HTMLElement | null;
        // body や null は復帰先として不適切なので保存せず、
        // launchSourceRef が null のままなら DialogContent 側の previousActiveElement
        // （フォールバック）が復帰先として使われる（CodeRabbit dialog.tsx:204 スレッド）。
        if (active && active !== document.body) {
          launchSourceRef.current = active;
        }
      }
    }
    prevOpenRef.current = open;
  }, [open, launchSourceRef]);

  // open=false の間は起動元を null にする。拒否された開く要求で
  // launchSourceRef に残った起動元が、親による直接の open=true で次のオープンに
  // 持ち越されないようクリアする（CodeRabbit dialog.tsx:204 スレッド）。
  // 依存配列を省略して毎レンダー実行し、open が false のまま変化しない
  // 拒否後の状態でも確実にクリアする。
  React.useEffect(() => {
    if (!open) {
      launchSourceRef.current = null;
    }
  });

  return (
    <DialogProvider
      open={open}
      onOpenChange={handleOpenChange}
      launchSource={launchSourceRef}
      previousActiveElement={dialogPreviousActiveElement}
    >
      {children}
    </DialogProvider>
  );
}

export interface DialogTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export function DialogTrigger({ className, children, onClick, ...props }: DialogTriggerProps) {
  const { open, onOpenChange } = useDialog();
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    // ユーザーの onClick を先に呼び、拒否フラグなどを内部の onOpenChange
    // 評価前に反映させる（拒否された開く要求の扱いのため）。
    onClick?.(e);
    onOpenChange(!open);
  };
  return (
    <button
      type="button"
      onClick={handleClick}
      aria-expanded={open}
      aria-haspopup="dialog"
      className={cn("inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50", className)}
      {...props}
    >
      {children}
    </button>
  );
}

export interface DialogContentProps extends React.HTMLAttributes<HTMLDivElement> {
  onClose?: () => void;
}

export function DialogContent({ onClose, className, children, ...props }: DialogContentProps) {
  const { open, onOpenChange, launchSource, previousActiveElement } = useDialog();
  const ref = React.useRef<HTMLDivElement>(null);
  // Dialog を介さずに DialogContent を直接使う場合のフォールバック。
  // Dialog 経由の場合はコンテキストの previousActiveElement が優先される。
  const fallbackPreviousActiveElement = React.useRef<HTMLElement | null>(null);
  const onCloseRef = React.useRef(onClose);
  // コミット時に同期する。レンダー中に ref を書き換えると、React がレンダーを再再生・破棄した際に
  // コミットしない UI から値が漏れうる（React Doctor: no-ref-current-in-render）。
  React.useEffect(() => {
    onCloseRef.current = onClose;
  });

  // ダイアログが開く直前のフォーカス要素（起動元）を記録する。
  // open=false の間は focusin イベントでフォーカス移動を追跡し、
  // ダイアログが開いたら固定する。これは Dialog を介さずに DialogContent を直接使う場合の
  // フォールバック。Dialog 経由の場合は launchSource（onOpenChange 呼び出し直前に
  // document.activeElement を保存したもの）が優先されるため、autoFocus の影響を受けない。
  React.useLayoutEffect(() => {
    if (typeof document === "undefined") return;
    if (open) return;
    const handleFocus = (e: FocusEvent) => {
      fallbackPreviousActiveElement.current = e.target as HTMLElement | null;
    };
    document.addEventListener("focusin", handleFocus);
    return () => document.removeEventListener("focusin", handleFocus);
  }, [open]);

  // Escape キーでダイアログを閉じる (onClose のインライン関数変更で effect が再実行されないよう ref を使う)
  // 入れ子ダイアログ対応：最前面のダイアログ（role="dialog" / "alertdialog"）だけが
  // Escape を処理し、親ダイアログを誤って閉じない。document.activeElement が body の
  // 場合（フォーカス lost）も最前面のみが処理する。
  React.useEffect(() => {
    if (!open) return;
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (findActiveDialog(ref.current) !== ref.current) return;
      onOpenChange(false);
      onCloseRef.current?.();
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [open, onOpenChange]);

  // 開いているダイアログのみを登録簿に入れる。退出中のダイアログは
  // findActiveDialog の最前面判定から除外される。
  React.useEffect(() => {
    const dialogElement = ref.current;
    if (!dialogElement) return;
    if (open) {
      openDialogRegistry.add(dialogElement);
    } else {
      openDialogRegistry.delete(dialogElement);
    }
    return () => {
      openDialogRegistry.delete(dialogElement);
    };
  }, [open]);

  const prevOpenRef = React.useRef(open);

  // launchSource は「ダイアログが開いている間だけ」有効にする。
  // open=true→false の実際の閉鎖時だけ null にし、StrictMode の effect 再実行
  //（open の値が変わらない cleanup→setup）では消去しない。
  // setup（open=true の時）は Dialog の onOpenChange で設定済みの launchSource.current を
  // 読み取るだけなので、再設定不要。
  React.useEffect(() => {
    if (prevOpenRef.current && !open) {
      launchSource.current = null;
    }
    prevOpenRef.current = open;
  }, [open, launchSource]);

  React.useEffect(() => {
    if (!open) return;

    const unlock = enableScrollLock();

    // 開いた時点での復帰先とダイアログ要素をクリーンアップまで保持。
    // Dialog で保存した launchSource（ダイアログを開く直前のフォーカス要素）を優先し、
    // フォールバックとして open=false の間に focusin で追跡した previousActiveElement を使う。
    // DOM から削除済みの要素（isConnected === false）は復帰先として不適切。
    // 接続済みの有効な起動元がない場合は、フォーカス復帰をスキップする（既存欠陥：body に残る）。
    const restoreTarget =
      launchSource.current ?? previousActiveElement.current;
    const validRestoreTarget =
      restoreTarget && restoreTarget.isConnected ? restoreTarget : null;
    const dialogElement = ref.current;

    // autoFocus 要素がすでにフォーカス済みなら移動させない
    if (!dialogElement?.contains(document.activeElement)) {
      dialogElement?.focus();
    }

    return () => {
      unlock();
      const active = document.activeElement;
      // StrictMode の effect 再実行では setup でフォーカスがダイアログ内（dialogElement 自体や
      // autoFocus 入力欄など）に戻るため、ここで復帰すると autoFocus 入力欄のフォーカスが
      // 奪われる。ダイアログ内にフォーカスがある場合は復帰をスキップする。
      // 実際の閉鎖時はフォーカスが body に移るかダイアログが DOM から削除されるため、
      // dialogElement.contains(active) は false になり復帰が行われる。
      if (dialogElement?.contains(active)) return;
      // 別の開いたダイアログ内にフォーカスがある場合は、そのダイアログの操作を妨げないよう復帰しない。
      const focusInOtherDialog = Array.from(openDialogRegistry).some(
        (d) => d !== dialogElement && d.contains(active),
      );
      if (validRestoreTarget && !focusInOtherDialog) {
        validRestoreTarget.focus();
      }
    };
  }, [open]);

  // Tab キーのフォーカス封じ込め。ダイアログ内のフォーカス可能要素間で循環させ、
  // 背景の操作可能要素へフォーカスが移らないようにする。
  React.useEffect(() => {
    if (!open) return;

    const handleKeydown = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const dialogElement = ref.current;
      if (!dialogElement) return;
      // 最前面のダイアログ（role="dialog" / "alertdialog"）だけが Tab イベントを
      // 処理する。入れ子の場合、外側のダイアログのリスナーが子ダイアログの
      // Tab 処理を邪魔しないようにする。document.activeElement が body の場合も
      // 最前面のみが処理する。
      if (findActiveDialog(dialogElement) !== dialogElement) return;
      const focusable = Array.from(
        dialogElement.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"]), [contenteditable="true"], summary, iframe, audio[controls], video[controls]',
        ),
      ).filter(
        (el) =>
          !el.hasAttribute("disabled") &&
          !el.matches(":disabled") &&
          !el.matches('[tabindex="-1"]') &&
          el.offsetParent !== null &&
          getComputedStyle(el).visibility !== "hidden",
      );

      if (focusable.length === 0) {
        e.preventDefault();
        dialogElement.focus();
        return;
      }

      const current = document.activeElement as HTMLElement | null;
      const currentIndex = focusable.indexOf(current ?? dialogElement);

      if (e.shiftKey) {
        const nextIndex =
          currentIndex < 0 ? focusable.length - 1 : (currentIndex - 1 + focusable.length) % focusable.length;
        const next = focusable[nextIndex];
        e.preventDefault();
        next.focus();
      } else {
        const next = focusable[(currentIndex + 1) % focusable.length];
        e.preventDefault();
        next.focus();
      }
    };

    document.addEventListener("keydown", handleKeydown);
    return () => document.removeEventListener("keydown", handleKeydown);
  }, [open]);

  if (!open) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm"
        onClick={() => onOpenChange(false)}
      />
      <div
        ref={ref}
        tabIndex={-1}
        // メニュー外の本文クリックも document に届くよう、ここでは伝播を止めない。
        // コンテキストメニューの閉鎖処理は document のクリックに依存するため、
        // メニュー外クリックでも document にイベントを届けることでメニューを閉じられるようにする。
        // ダイアログ背景（onOpenChange）とは別の要素なので、ここで伝播を止めなくても背景クリックには影響しない。
        onClick={(e) => {
          const target = e.target as HTMLElement | null;
          // メニュー項目そのものをクリックした場合は項目選択時の閉鎖を維持し、
          // それ以外のダイアログ内クリックは document に伝播させる。
          if (target?.closest('[role="menuitem"]')) {
            return;
          }
        }}
        className={cn(
          "fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg rounded-lg ring-1 ring-black ring-opacity-5 sm:rounded-lg",
          className,
        )}
        role="dialog"
        aria-modal={true}
        {...props}
      >
        {children}
      </div>
    </>
  );
}

export interface DialogHeaderProps extends React.HTMLAttributes<HTMLDivElement> {}

export function DialogHeader({ className, ...props }: DialogHeaderProps) {
  return (
    <div
      className={cn("flex flex-col space-y-1.5 text-sm", className)}
      {...props}
    />
  );
}

export interface DialogTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {}

export function DialogTitle({ className, ...props }: DialogTitleProps) {
  return (
    <h2
      className={cn("text-lg font-semibold text-foreground tracking-tight", className)}
      {...props}
    />
  );
}

export interface DialogDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {}

export function DialogDescription({ className, ...props }: DialogDescriptionProps) {
  return (
    <p
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

export interface DialogFooterProps extends React.HTMLAttributes<HTMLDivElement> {}

export function DialogFooter({ className, ...props }: DialogFooterProps) {
  return (
    <div
      className={cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2 pt-4", className)}
      {...props}
    />
  );
}

export interface DialogCloseProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  onClose?: () => void;
}

export function DialogClose({ className, onClose, onClick, children, ...props }: DialogCloseProps) {
  const { onOpenChange } = useDialog();
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    onOpenChange(false);
    onClose?.();
    onClick?.(e);
  };
  const defaultIcon = (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 6 L6 18" />
      <path d="M6 6 l12 12" />
    </svg>
  );
  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="閉じる"
      className={cn(
        "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
        className,
      )}
      {...props}
    >
      {children ?? defaultIcon}
      <span className="sr-only">閉じる</span>
    </button>
  );
}
