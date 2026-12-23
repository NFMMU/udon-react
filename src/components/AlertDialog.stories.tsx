import type { Meta, StoryObj } from "@storybook/react-vite";
import { AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogCancel, AlertDialogAction, AlertDialogFooter } from "./alert-dialog";

const meta = {
  title: "Components/Alert Dialog",
  component: AlertDialog,
  parameters: { layout: "centered" },
} satisfies Meta<typeof AlertDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: (
      <>
        <AlertDialogTrigger>削除する</AlertDialogTrigger>
        <AlertDialogContent onClose={() => {}}>
          <AlertDialogHeader>
            <AlertDialogTitle>項目を削除しますか？</AlertDialogTitle>
            <AlertDialogDescription>この操作は元に戻せません。</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>キャンセル</AlertDialogCancel>
            <AlertDialogAction>削除する</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </>
    ),
  },
  render: ({ children }) => (
    <AlertDialog open={true} onOpenChange={() => {}}>
      {children}
    </AlertDialog>
  ),
};
