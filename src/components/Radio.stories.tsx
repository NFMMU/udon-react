import type { Meta, StoryObj } from "@storybook/react-vite";
import { Radio } from "./forms";

const meta = {
	title: "Components/Radio",
	component: Radio,
	parameters: { layout: "centered" },
} satisfies Meta<typeof Radio>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
	args: { label: "選択肢" },
};
