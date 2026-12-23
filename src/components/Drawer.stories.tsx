import type { Meta, StoryObj } from "@storybook/react-vite";
import { Drawer, DrawerTrigger, DrawerContent, DrawerHeader, DrawerTitle, DrawerDescription, DrawerClose } from "./drawer";

const meta = {
  title: "Components/Drawer",
  component: Drawer,
  parameters: { layout: "centered" },
} satisfies Meta<typeof Drawer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: (
      <>
        <DrawerTrigger>ドロワーを開く</DrawerTrigger>
        <DrawerContent onClose={() => {}}>
          <DrawerHeader>
            <DrawerTitle>タイトル</DrawerTitle>
            <DrawerDescription>サイドからスライドインするパネルです。</DrawerDescription>
          </DrawerHeader>
          <DrawerClose />
        </DrawerContent>
      </>
    ),
  },
  render: ({ children }) => (
    <Drawer open={true} onOpenChange={() => {}}>
      {children}
    </Drawer>
  ),
};
