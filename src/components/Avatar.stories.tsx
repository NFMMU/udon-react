import type { Meta, StoryObj } from "@storybook/react-vite";
import { Avatar } from "./display";

const meta = {
	title: "Components/Avatar",
	component: Avatar,
	parameters: { layout: "centered" },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
	args: { name: "ゆいと" },
};
