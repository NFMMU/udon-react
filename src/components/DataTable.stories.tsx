import type { Meta, StoryObj } from "@storybook/react-vite";
import { DataTable } from "./data-table";

const meta = {
  title: "Components/Data Table",
  component: DataTable,
  parameters: { layout: "centered" },
} satisfies Meta<typeof DataTable>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    columns: [
      { key: "name", header: "名前" },
      { key: "role", header: "役割" },
      { key: "status", header: "ステータス" },
    ],
    data: [
      { name: "田中 太郎", role: "管理者", status: "有効" },
      { name: "佐藤 花子", role: "ユーザー", status: "有効" },
      { name: "鈴木 次郎", role: "ユーザー", status: "無効" },
    ],
  },
};
