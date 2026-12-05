import type { Meta, StoryObj } from "storybook";
import { Toast } from "./feedback";

const meta = {
	title: "Components/Toast",
	component: Toast,
	parameters: { layout: "centered" },
} satisfies Meta<typeof Toast>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
	args: { children: "保存しました。" },
};
