import type { Meta, StoryObj } from "@storybook/react-vite";
import { Command } from "./command";

const meta = {
  title: "Components/Command",
  component: Command,
  parameters: { layout: "centered" },
} satisfies Meta<typeof Command>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    items: [
      { value: "new", label: "新規作成", description: "新しいファイルを作成します" },
      { value: "open", label: "開く", description: "既存のファイルを開きます" },
      { value: "save", label: "保存", description: "現在のファイルを保存します" },
      { value: "settings", label: "設定", description: "アプリケーション設定を開きます" },
    ],
    onSelect: (value) => console.log("selected:", value),
  },
};
