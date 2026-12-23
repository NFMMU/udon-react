import type { Meta, StoryObj } from "@storybook/react-vite";
import { Message } from "./message";

const meta = {
  title: "Components/Message",
  component: Message,
  parameters: { layout: "centered" },
} satisfies Meta<typeof Message>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: "これはデフォルトのメッセージです。",
  },
};

export const Destructive: Story = {
  args: {
    variant: "destructive",
    children: "エラーが発生しました。",
  },
};

export const Info: Story = {
  args: {
    variant: "info",
    children: "お知らせがあります。",
  },
};

export const Success: Story = {
  args: {
    variant: "success",
    children: "正常に完了しました。",
  },
};
