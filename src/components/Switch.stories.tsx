import type { Meta, StoryObj } from "storybook";
import { Switch } from "./forms";

const meta = {
	title: "Components/Switch",
	component: Switch,
	parameters: { layout: "centered" },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
	args: { label: "有効" },
};
