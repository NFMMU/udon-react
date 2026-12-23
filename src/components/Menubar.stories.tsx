import type { Meta, StoryObj } from "@storybook/react-vite";
import { Menubar, MenubarMenu, MenubarContent, MenubarItem, MenubarSeparator, MenubarLabel, MenubarGroup } from "./menubar";

const meta = {
  title: "Components/Menubar",
  component: Menubar,
  parameters: { layout: "centered" },
} satisfies Meta<typeof Menubar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: (
      <>
        <MenubarMenu>ファイル</MenubarMenu>
        <MenubarContent onClose={() => {}}>
          <MenubarItem>新規作成</MenubarItem>
          <MenubarItem>開く</MenubarItem>
          <MenubarSeparator />
          <MenubarItem>保存</MenubarItem>
        </MenubarContent>
      </>
    ),
  },
  render: ({ children }) => (
    <Menubar open={true} onOpenChange={() => {}}>
      {children}
    </Menubar>
  ),
};
