import type { Meta, StoryObj } from "@storybook/react-vite";
import { DropdownSelector } from "./select";

const meta = {
	title: "Components/DropdownSelector",
	component: DropdownSelector,
	parameters: { layout: "centered" },
} satisfies Meta<typeof DropdownSelector>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
	args: { options: [{ value: "a", label: "A" }, { value: "b", label: "B" }] },
};
