import * as React from "react";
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
  args: { children: null },
  render: () => {
    const [open, setOpen] = React.useState(false);
    return (
      <div className="flex flex-col items-center gap-4">
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger>ダイアログを開く</DialogTrigger>
          <DialogContent onClose={() => setOpen(false)}>
            <DialogHeader>
              <DialogTitle>タイトル</DialogTitle>
              <DialogDescription>説明文がここに入ります。</DialogDescription>
            </DialogHeader>
            <DialogClose />
          </DialogContent>
        </Dialog>
      </div>
    );
  },
};
