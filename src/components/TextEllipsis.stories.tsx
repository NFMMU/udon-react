import type { Meta, StoryObj } from "@storybook/react-vite";
import { TextEllipsis } from "./display";

const meta = {
	title: "Components/TextEllipsis",
	component: TextEllipsis,
	parameters: { layout: "centered" },
} satisfies Meta<typeof TextEllipsis>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
	args: { children: "長い文章をここに置きます。2行までを目安にします。" },
};
