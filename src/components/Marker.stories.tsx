import type { Meta, StoryObj } from "@storybook/react-vite";
import { Marker } from "./marker";

const meta = {
  title: "Components/Marker",
  component: Marker,
  parameters: { layout: "centered" },
} satisfies Meta<typeof Marker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { children: "NEW" },
};
