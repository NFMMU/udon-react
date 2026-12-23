import type { Meta, StoryObj } from "@storybook/react-vite";
import { Sidebar, SidebarTrigger, SidebarContent, SidebarItem, SidebarGroup, SidebarSubmenu } from "./sidebar";

const meta = {
  title: "Components/Sidebar",
  component: Sidebar,
  parameters: { layout: "centered" },
} satisfies Meta<typeof Sidebar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: (
      <>
        <SidebarTrigger />
        <SidebarContent>
          <SidebarGroup label="ナビゲーション">
            <SidebarItem>ホーム</SidebarItem>
            <SidebarItem active={true}>ダッシュボード</SidebarItem>
            <SidebarItem>設定</SidebarItem>
          </SidebarGroup>
          <SidebarSubmenu title="アカウント">
            <SidebarItem>プロフィール</SidebarItem>
            <SidebarItem>ログアウト</SidebarItem>
          </SidebarSubmenu>
        </SidebarContent>
      </>
    ),
  },
  render: ({ children }) => (
    <Sidebar defaultCollapsed={false} className="h-[400px]">
      {children}
    </Sidebar>
  ),
};
