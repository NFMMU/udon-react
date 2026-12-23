import type { Meta, StoryObj } from "@storybook/react-vite";
import { Bubble } from "./bubble";

const meta = {
  title: "Components/Bubble",
  component: Bubble,
  parameters: { layout: "centered" },
} satisfies Meta<typeof Bubble>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { children: "バブル" },
};
