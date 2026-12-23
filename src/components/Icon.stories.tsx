import type { Meta, StoryObj } from "@storybook/react-vite";
import { Icon } from "./icon";

const meta = {
	title: "Components/Icon",
	component: Icon,
	parameters: { layout: "centered" },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
	args: { name: "検索" },
};
