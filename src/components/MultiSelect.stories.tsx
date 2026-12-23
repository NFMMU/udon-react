import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { MultiSelect } from "./select";

const meta = {
	title: "Components/MultiSelect",
	component: MultiSelect,
	parameters: { layout: "centered" },
} satisfies Meta<typeof MultiSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
	// 選択を state で持つことで、クリックで切り替わる。
	render: (args) => {
		const [values, setValues] = React.useState(args.values);
		return <MultiSelect {...args} values={values} onChange={setValues} />;
	},
	args: {
		options: ["A", "B"],
		values: [],
	},
};