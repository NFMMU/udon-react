import type { Meta, StoryObj } from "@storybook/react-vite";
import { FocusRing } from "./button";

const meta = {
	title: "Components/FocusRing",
	component: FocusRing,
	parameters: { layout: "centered" },
} satisfies Meta<typeof FocusRing>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
	args: { children: "フォーカス中の要素" },
};
