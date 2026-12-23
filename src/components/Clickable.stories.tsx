import type { Meta, StoryObj } from "@storybook/react-vite";
import { Clickable } from "./button";

const meta = {
	title: "Components/Clickable",
	component: Clickable,
	parameters: { layout: "centered" },
} satisfies Meta<typeof Clickable>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
	args: { children: "クリックできる面" },
};
