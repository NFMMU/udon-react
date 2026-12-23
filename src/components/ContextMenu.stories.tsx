import type { Meta, StoryObj } from "@storybook/react-vite";
import { ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuItem, ContextMenuSeparator } from "./context-menu";

const meta = {
  title: "Components/Context Menu",
  component: ContextMenu,
  parameters: { layout: "centered" },
} satisfies Meta<typeof ContextMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: (
      <>
        <ContextMenuTrigger>
          <div className="w-40 h-40 bg-muted border rounded-lg flex items-center justify-center">
            右クリックしてください
          </div>
        </ContextMenuTrigger>
        <ContextMenuContent onClose={() => {}}>
          <ContextMenuItem onClick={() => {}}>切り取り</ContextMenuItem>
          <ContextMenuItem onClick={() => {}}>コピー</ContextMenuItem>
          <ContextMenuItem onClick={() => {}}>貼り付け</ContextMenuItem>
          <ContextMenuSeparator />
          <ContextMenuItem onClick={() => {}}>すべて選択</ContextMenuItem>
        </ContextMenuContent>
      </>
    ),
  },
  render: ({ children }) => (
    <ContextMenu open={true} onOpenChange={() => {}}>
      {children}
    </ContextMenu>
  ),
};
