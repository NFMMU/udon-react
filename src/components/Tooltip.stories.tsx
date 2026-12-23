import type { Meta, StoryObj } from "@storybook/react-vite";
import { Tooltip } from "./display";

const meta = {
	title: "Components/Tooltip",
	component: Tooltip,
	parameters: { layout: "centered" },
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
	args: { label: "補足の説明", children: "対象" },
};
