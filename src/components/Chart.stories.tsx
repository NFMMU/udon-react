import type { Meta, StoryObj } from "@storybook/react-vite";
import { Chart } from "./chart";

const meta = {
  title: "Components/Chart",
  component: Chart,
  parameters: { layout: "centered" },
} satisfies Meta<typeof Chart>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Bar: Story = {
  args: {
    type: "bar",
    data: [
      { name: "1月", value: 40 },
      { name: "2月", value: 80 },
      { name: "3月", value: 60 },
      { name: "4月", value: 90 },
      { name: "5月", value: 50 },
    ],
  },
};

export const Line: Story = {
  args: {
    type: "line",
    data: [
      { name: "1月", value: 40 },
      { name: "2月", value: 80 },
      { name: "3月", value: 60 },
      { name: "4月", value: 90 },
      { name: "5月", value: 50 },
    ],
  },
};
