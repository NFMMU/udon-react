import type { Meta, StoryObj } from "@storybook/react-vite";
import { Item } from "./item";

const meta = {
  title: "Components/Item",
  component: Item,
  parameters: { layout: "centered" },
} satisfies Meta<typeof Item>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { children: "リストアイテム" },
};
