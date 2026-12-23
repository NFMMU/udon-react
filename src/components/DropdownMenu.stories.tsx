import type { Meta, StoryObj } from "@storybook/react-vite";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuLabel } from "./dropdown-menu";

const meta = {
  title: "Components/Dropdown Menu",
  component: DropdownMenu,
  parameters: { layout: "centered" },
} satisfies Meta<typeof DropdownMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: (
      <>
        <DropdownMenuTrigger>メニュー</DropdownMenuTrigger>
        <DropdownMenuContent onClose={() => {}}>
          <DropdownMenuLabel>アカウント</DropdownMenuLabel>
          <DropdownMenuItem onClick={() => {}}>プロフィール</DropdownMenuItem>
          <DropdownMenuItem onClick={() => {}}>設定</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => {}}>ログアウト</DropdownMenuItem>
        </DropdownMenuContent>
      </>
    ),
  },
  render: ({ children }) => (
    <DropdownMenu open={true} onOpenChange={() => {}}>
      {children}
    </DropdownMenu>
  ),
};
