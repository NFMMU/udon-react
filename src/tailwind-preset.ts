import type { Config } from "tailwindcss";

/**
 * Tailwind 設定に追加して使うプリセット。
 *   import udon from "@nfmmu/udon-react/tailwind-preset";
 *   export default { presets: [udon], content: [...] } satisfies Config;
 *
 * 色・角丸・フォントは CSS 変数（src/tokens.css）に寄せて、
 * `hsl(var(--*))` 形式の値を Tailwind ユーティリティから参照できるようにする。
 */
const preset: Partial<Config> = {
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        muted: "hsl(var(--muted))",
        "muted-foreground": "hsl(var(--muted-foreground))",
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",

        primary: "hsl(var(--primary))",
        "primary-foreground": "hsl(var(--primary-foreground))",
        secondary: "hsl(var(--secondary))",
        "secondary-foreground": "hsl(var(--secondary-foreground))",

        accent: "hsl(var(--accent))",
        "accent-foreground": "hsl(var(--accent-foreground))",

        destructive: "hsl(var(--destructive))",
        "destructive-foreground": "hsl(var(--destructive-foreground))",

        success: "hsl(var(--success))",
        "success-foreground": "hsl(var(--success-foreground))",

        info: "hsl(var(--info))",
        "info-foreground": "hsl(var(--info-foreground))",
      },
      borderRadius: {
        sm: "4px",
        md: "8px",
        lg: "12px",
        full: "9999px",
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        mono: ["var(--font-mono)"],
      },
      boxShadow: {
        sm: "var(--shadow-sm)",
        md: "var(--shadow-md)",
      },
    },
  },
};

export default preset;
