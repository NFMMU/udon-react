import type { Meta, StoryObj } from "@storybook/react-vite";
import { MessageScroller, MessageScrollerItem } from "./message-scroller";

const meta = {
  title: "Components/Message Scroller",
  component: MessageScroller,
  parameters: { layout: "centered" },
} satisfies Meta<typeof MessageScroller>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <MessageScroller className="h-[300px] w-[400px]">
      <MessageScrollerItem align="left">こんにちは</MessageScrollerItem>
      <MessageScrollerItem align="right">こんにちは、お元気ですか？</MessageScrollerItem>
      <MessageScrollerItem align="left">元気です、ありがとう！</MessageScrollerItem>
      <MessageScrollerItem align="right">よかったです。</MessageScrollerItem>
    </MessageScroller>
  ),
};
