import type { Meta, StoryObj } from "@storybook/react-vite";
import { Skeleton } from "./skeleton";

const meta = {
	title: "Components/Skeleton",
	component: Skeleton,
	parameters: { layout: "centered" },
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	args: {},
};

export const Custom: Story = {
	args: { width: "200px", height: "40px" },
};

export const Circle: Story = {
	args: { width: "40px", height: "40px", className: "rounded-full" },
};
