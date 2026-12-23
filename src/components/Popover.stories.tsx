import type { Meta, StoryObj } from "@storybook/react-vite";
import { Popover, PopoverTrigger, PopoverContent } from "./popover";

const meta = {
  title: "Components/Popover",
  component: Popover,
  parameters: { layout: "centered" },
} satisfies Meta<typeof Popover>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: (
      <>
        <PopoverTrigger>トグル</PopoverTrigger>
        <PopoverContent onClose={() => {}}>
          ポップオーバーのコンテンツです。
        </PopoverContent>
      </>
    ),
  },
  render: ({ children }) => (
    <Popover open={true} onOpenChange={() => {}}>
      {children}
    </Popover>
  ),
};
