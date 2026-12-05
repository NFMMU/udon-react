import type { Meta, StoryObj } from "storybook";
import { MultiSelect } from "./select";

const meta = {
	title: "Components/MultiSelect",
	component: MultiSelect,
	parameters: { layout: "centered" },
} satisfies Meta<typeof MultiSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
	args: { options: ["A", "B"], values: [] },
};
