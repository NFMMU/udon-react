import type { Meta, StoryObj } from "@storybook/react-vite";
import { Switch } from "./forms";

const meta = {
	title: "Components/Switch",
	component: Switch,
	parameters: { layout: "centered" },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
	// off と disabled を並べて、見た目の違いが分かるようにする。
	render: (args) => (
		<div className="flex flex-col gap-4">
			<Switch {...args} label="オン" defaultChecked />
			<Switch {...args} label="オフ" />
			<Switch {...args} label="無効（オフ）" disabled />
			<Switch {...args} label="無効（オン）" disabled defaultChecked />
		</div>
	),
	args: {},
};