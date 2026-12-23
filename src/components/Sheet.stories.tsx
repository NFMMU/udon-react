import type { Meta, StoryObj } from "@storybook/react-vite";
import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetClose } from "./sheet";

const meta = {
  title: "Components/Sheet",
  component: Sheet,
  parameters: { layout: "centered" },
} satisfies Meta<typeof Sheet>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: (
      <>
        <SheetTrigger>シートを開く</SheetTrigger>
        <SheetContent onClose={() => {}}>
          <SheetHeader>
            <SheetTitle>タイトル</SheetTitle>
            <SheetDescription>下部からスライドインするパネルです。</SheetDescription>
          </SheetHeader>
          <SheetClose />
        </SheetContent>
      </>
    ),
  },
  render: ({ children }) => (
    <Sheet open={true} onOpenChange={() => {}}>
      {children}
    </Sheet>
  ),
};
