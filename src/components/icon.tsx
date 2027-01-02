import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { IconDefinition } from "@fortawesome/free-solid-svg-icons";
import {
  faMagnifyingGlass,
  faPlus,
  faMinus,
  faXmark,
  faCheck,
  faArrowRight,
  faArrowLeft,
  faArrowUp,
  faArrowDown,
  faUpload,
  faDownload,
  faTrash,
  faPen,
  faEye,
  faEyeSlash,
  faKey,
  faUser,
  faHome,
  faBars,
  faCircleInfo,
  faCopy,
  faPaste,
  faShareNodes,
  faExternalLink,
  faLink,
  faEnvelope,
  faBell,
  faBookmark,
  faStar,
  faHeart,
  faTag,
  faFilter,
  faSort,
  faCalendar,
  faClock,
  faHistory,
  faFolder,
  faFile,
  faImage,
  faVideo,
  faMusic,
  faMicrophone,
  faCamera,
  faCube,
  faCircle,
  faLightbulb,
  faGears,
  faTriangleExclamation,
  faSignIn,
  faSignOut,
  faCircleCheck,
  faFloppyDisk,
  faPrint,
  faArchive,
  faRotateRight,
  faComment,
} from "@fortawesome/free-solid-svg-icons";
import { cn } from "../lib/cn";

/**
 * アイコンは Font Awesome フリープラン (@fortawesome/free-solid-svg-icons)
 * から選定する。自作の SVG パス定義は持たない。
 * 定義オブジェクトを直接渡すため、利用側でのライブラリ登録は不要。
 * 表現に適した無料アイコンがない記号のみ、従来のフォールバック SVG を残す。
 */
export const iconMap: Record<string, IconDefinition> = {
  "検索": faMagnifyingGlass,
  "追加": faPlus,
  "削除": faMinus,
  "閉じる": faXmark,
  "チェック": faCheck,
  "右矢印": faArrowRight,
  "左矢印": faArrowLeft,
  "上矢印": faArrowUp,
  "下矢印": faArrowDown,
  "アップロード": faUpload,
  "ダウンロード": faDownload,
  "ゴミ箱": faTrash,
  "編集": faPen,
  "表示": faEye,
  "非表示": faEyeSlash,
  "鍵": faKey,
  "ユーザー": faUser,
  "ホーム": faHome,
  "メニュー": faBars,
  "情報": faCircleInfo,
  "コピー": faCopy,
  "貼り付け": faPaste,
  "共有": faShareNodes,
  "外部リンク": faExternalLink,
  "リンク": faLink,
  "メール": faEnvelope,
  "ベル": faBell,
  "ブックマーク": faBookmark,
  "星": faStar,
  "ハート": faHeart,
  "タグ": faTag,
  "フィルタ": faFilter,
  "並び替え": faSort,
  "カレンダー": faCalendar,
  "時計": faClock,
  "履歴": faHistory,
  "フォルダ": faFolder,
  "ファイル": faFile,
  "画像": faImage,
  "動画": faVideo,
  "音楽": faMusic,
  "音符": faMusic,
  "マイク": faMicrophone,
  "カメラ": faCamera,
  "立方体": faCube,
  "球": faCircle,
  "ライト": faLightbulb,
  "設定": faGears,
  "ヘルプ": faCircleInfo,
  "警告": faTriangleExclamation,
  "ログイン": faSignIn,
  "ログアウト": faSignOut,
  "選択": faCircleCheck,
  "保存": faFloppyDisk,
  "印刷": faPrint,
  "アーカイブ": faArchive,
  "再読み込み": faRotateRight,
  "コメント": faComment,
};

/**
 * Font Awesome フリーにない記号のフォールバック（24px グリッド・線 1.75・線端丸め）。
 */
const fallbackIconPaths: Record<string, string> = {
  "波形": '<path d="M2 12 H4 L6 7 L9 17 L12 9 L15 15 L18 5 L20 12 H22"/>',
  "テクスチャ": '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 15 L8 10 L12 14 L15 11 L21 17"/><circle cx="8" cy="8" r="1.5"/>',
  "軸": '<path d="M4 20 H20 M20 20 L17 17 M20 20 L17 23"/><path d="M4 20 V4 M4 4 L1 7 M4 4 L7 7"/><path d="M4 20 L13 14 M13 14 L11 15 M13 14 L12 17"/>',
  "ステージ": '<path d="M3 14 L12 9 L21 14 L12 19 Z"/><path d="M3 14 V18 L12 23 L21 18 V14"/>',
  "モデル": '<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5 V14 M12 14 L8 20 M12 14 L16 20 M7 10 L12 9 L17 10"/>',
  "楽譜": '<path d="M4 7 H20 M4 11 H20 M4 15 H20 M4 19 H20"/><circle cx="9" cy="15" r="2"/><path d="M11 15 V7"/><circle cx="17" cy="19" r="2"/><path d="M19 19 V10"/>',
};

export interface IconProps extends Omit<React.SVGProps<SVGSVGElement>, "name" | "mask"> {
  name: string;
  size?: number;
}

export function Icon({ name, size, className, style, transform, width, height, ...props }: IconProps) {
  const iconKey = iconMap[name];
  const hasExplicitDimension = size !== undefined || width !== undefined || height !== undefined;
  // size/width/height 指定時は既定の size-6 を適用せず、直接寸法を反映する
  const classes = cn(!hasExplicitDimension && "size-6", className);

  // style.transform は CSS プロパティとして保持し、transform prop（SVG 属性構文）が
  // 優先して上書きする
  const { ...restStyle } = style || {};

  // SVG の transform 属性構文 (例: rotate(90)) を CSS transform 構文 (例: rotate(90deg)) に変換する
  const cssTransform = svgTransformToCss(transform);

  const dimensionStyle = {
    ...(size !== undefined ? { width: size, height: size } : {}),
    ...(width !== undefined ? { width } : {}),
    ...(height !== undefined ? { height } : {}),
    ...restStyle,
  };
  // FontAwesomeIcon 分岐では style.transform（CSS 構文）をベースにし、
  // transform prop（SVG 属性構文）が指定されていれば CSS 変換版で上書きする
  // (FontAwesomeIcon の transform prop は SVG 属性として解釈されるため)
  const faStyle = {
    ...dimensionStyle,
    ...restStyle,
    ...(cssTransform ? { transform: cssTransform } : {}),
  };

  if (!iconKey) {
    const body = fallbackIconPaths[name];
    if (!body) return null;
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size ?? width}
        height={size ?? height}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
        className={classes}
        style={{ ...dimensionStyle, ...restStyle }}
        transform={transform}
        dangerouslySetInnerHTML={{ __html: body }}
        {...props}
      />
    );
  }
  return (
    <FontAwesomeIcon
      icon={iconKey}
      className={classes}
      aria-hidden
      style={faStyle}
      {...props}
    />
  );
}

// SVG の transform 属性構文 (例: rotate(90)) を CSS transform 構文 (例: rotate(90deg)) に変換する
// .5, +90, 1e1 のような数値表記も認識し、translate は px、rotate/skew は deg、
// scale/matrix は単位なしで出力し、引数の区切りをカンマに正規化する。
function svgTransformToCss(svgTransform: string | undefined): string | undefined {
  if (!svgTransform) return undefined;
  return svgTransform.replace(
    /(rotate|translate|scale|skewX|skewY|matrix)\(\s*([^)]*)\s*\)/gi,
    (_, fn, args) => {
      const name = fn.toLowerCase();
      const parts = (args as string).split(/[\s,]+/).filter((n: string) => n !== "");
      const isTranslate = name === "translate";
      // fn は toLowerCase で小文字化済み（line 216）のため、比較値も小文字で揃える
      const isAngle = name === "rotate" || name === "skewx" || name === "skewy";
      // 先頭の符号（+90 など）も数値として認識する
      const nums = parts.map((n, i) => {
        if (/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(n)) {
          // rotate の 1 引数目（角度）と translate の引数には単位をつけ、
          // rotate の 2、3 引数目（中心座標）などは単位なしのまま出力する
          if (isAngle && i === 0) return `${n}deg`;
          if (isTranslate) return `${n}px`;
          return n;
        }
        return n;
      });
      // 元の綴り（skewX/skewY など）を保って出力する
      return `${fn}(${nums.join(", ")})`;
    },
  );
}
