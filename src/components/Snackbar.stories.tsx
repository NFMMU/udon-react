import type { Meta, StoryObj } from "storybook";
import { Snackbar } from "./feedback";

const meta = {
	title: "Components/Snackbar",
	component: Snackbar,
	parameters: { layout: "centered" },
} satisfies Meta<typeof Snackbar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
	args: { children: "保存しました。" },
};
