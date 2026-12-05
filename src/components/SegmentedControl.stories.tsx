import type { Meta, StoryObj } from "storybook";
import { SegmentedControl } from "./forms";

const meta = {
	title: "Components/SegmentedControl",
	component: SegmentedControl,
	parameters: { layout: "centered" },
} satisfies Meta<typeof SegmentedControl>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
	args: { options: ["すべて", "公開", "下書き"], value: "すべて" },
};
