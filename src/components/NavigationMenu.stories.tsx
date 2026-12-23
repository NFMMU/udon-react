import type { Meta, StoryObj } from "@storybook/react-vite";
import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuTrigger, NavigationMenuContent, NavigationMenuLink } from "./navigation-menu";

const meta = {
  title: "Components/Navigation Menu",
  component: NavigationMenu,
  parameters: { layout: "centered" },
} satisfies Meta<typeof NavigationMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: (
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>ホーム</NavigationMenuTrigger>
          <NavigationMenuContent onClose={() => {}}>
            <NavigationMenuLink href="/">ダッシュボード</NavigationMenuLink>
            <NavigationMenuLink href="/settings">設定</NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>プロジェクト</NavigationMenuTrigger>
        </NavigationMenuItem>
      </NavigationMenuList>
    ),
  },
  render: ({ children }) => (
    <NavigationMenu open={true} onOpenChange={() => {}}>
      {children}
    </NavigationMenu>
  ),
};
