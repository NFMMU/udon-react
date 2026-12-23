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
  args: { value: 40 },
  render: (args) => <Progress {...args} className="h-2 w-64" />,
};

export const Large: Story = {
  args: { value: 80 },
  render: (args) => <Progress {...args} className="h-8 w-64" />,
};

export const Complete: Story = {
  args: { value: 100 },
  render: (args) => <Progress {...args} className="w-64" />,
};

export const Low: Story = {
  args: { value: 20 },
  render: (args) => <Progress {...args} className="w-64" />,
};
