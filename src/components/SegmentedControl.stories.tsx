import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { SegmentedControl } from "./forms";

const meta = {
	title: "Components/SegmentedControl",
	component: SegmentedControl,
	parameters: { layout: "centered" },
} satisfies Meta<typeof SegmentedControl>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
	// 選択を state で持つことで、クリックで切り替わる。
	render: (args) => {
		const [value, setValue] = React.useState(args.value);
		return <SegmentedControl {...args} value={value} onChange={setValue} />;
	},
	args: {
		options: ["すべて", "公開", "下書き"],
		value: "すべて",
	},
};