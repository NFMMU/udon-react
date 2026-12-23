import type { Meta, StoryObj } from "@storybook/react-vite";
import { Checkbox } from "./forms";

const meta = {
	title: "Components/Checkbox",
	component: Checkbox,
	parameters: { layout: "centered" },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
	args: { label: "同意する" },
};
