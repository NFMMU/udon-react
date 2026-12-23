import type { Meta, StoryObj } from "@storybook/react-vite";
import { Separator } from "./separator";

const meta = {
	title: "Components/Separator",
	component: Separator,
	parameters: { layout: "centered" },
} satisfies Meta<typeof Separator>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {
	args: {},
};

export const Vertical: Story = {
	render: () => (
		<div className="flex items-center gap-4 h-24">
			<span>左</span>
			<Separator orientation="vertical" />
			<span>右</span>
		</div>
	),
};
