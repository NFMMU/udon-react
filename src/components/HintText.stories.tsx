import type { Meta, StoryObj } from "@storybook/react-vite";
import { HintText } from "./forms";

const meta = {
	title: "Components/HintText",
	component: HintText,
	parameters: { layout: "centered" },
} satisfies Meta<typeof HintText>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
	args: { children: "入力の補足です。" },
};
