import type { Meta, StoryObj } from "@storybook/react-vite";
import { Progress } from "./progress";

const meta = {
  title: "Components/Progress",
  component: Progress,
  parameters: { layout: "centered" },
} satisfies Meta<typeof Progress>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { value: 65 },
};

export const Small: Story = {
  args: { value: 40, "aria-label": "小さな進捗バー" },
  render: (args) => <Progress {...args} className="h-2 w-64" />,
};

export const Large: Story = {
  args: { value: 80, "aria-label": "大きな進捗バー" },
  render: (args) => <Progress {...args} className="h-8 w-64" />,
};

export const Complete: Story = {
  args: { value: 100, "aria-label": "完了した進捗バー" },
  render: (args) => <Progress {...args} className="w-64" />,
};

export const Low: Story = {
  args: { value: 20, "aria-label": "進捗が少ない進捗バー" },
  render: (args) => <Progress {...args} className="w-64" />,
};

export const Indeterminate: Story = {
  render: () => (
    <div className="flex flex-col gap-2 w-64">
      <div
        role="progressbar"
        aria-label="読み込み中"
        aria-valuemin={0}
        aria-valuemax={100}
        className="relative h-4 w-full overflow-hidden rounded-full border bg-secondary shadow"
      >
        <div className="h-full bg-primary animate-pulse" />
      </div>
      <p className="text-xs text-muted-foreground">読み込み中...</p>
    </div>
  ),
};

export const WithLabel: Story = {
  args: { value: 65, "aria-label": "処理状況" },
  render: (args) => (
    <div className="flex flex-col gap-1 w-64">
      <Progress {...args} />
      <div className="flex justify-between text-xs text-foreground">
        <span>処理状況</span>
        <span>{args.value}%</span>
      </div>
    </div>
  ),
};
