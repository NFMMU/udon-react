import type { Meta, StoryObj } from "@storybook/react-vite";
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogClose } from "./dialog";

const meta = {
  title: "Components/Dialog",
  component: Dialog,
  parameters: { layout: "centered" },
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: (
      <>
        <DialogTrigger>ダイアログを開く</DialogTrigger>
        <DialogContent onClose={() => {}}>
          <DialogHeader>
            <DialogTitle>タイトル</DialogTitle>
            <DialogDescription>説明文がここに入ります。</DialogDescription>
          </DialogHeader>
          <DialogClose />
        </DialogContent>
      </>
    ),
  },
  render: ({ children }) => (
    <Dialog open={true} onOpenChange={() => {}}>
      {children}
    </Dialog>
  ),
};
