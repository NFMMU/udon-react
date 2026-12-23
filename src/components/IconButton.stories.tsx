import type { Meta, StoryObj } from "@storybook/react-vite";
import { IconButton } from "./button";

const meta = {
	title: "Components/IconButton",
	component: IconButton,
	parameters: { layout: "centered" },
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
	args: { label: "追加" },
};
