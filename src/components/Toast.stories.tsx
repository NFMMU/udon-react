import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./button";
import { Toast } from "./feedback";

const meta = {
	title: "Components/Toast",
	component: Toast,
	parameters: { layout: "centered" },
} satisfies Meta<typeof Toast>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
	// show ボタンで上から表示する。
	render: (args) => {
		const [show, setShow] = React.useState(false);
		return (
			<>
				<Button onClick={() => setShow(true)}>show</Button>
				{show ? (
					<div className="fixed top-4 right-4 z-[120]">
						<Toast {...args} />
					</div>
				) : null}
			</>
		);
	},
	args: {
		children: "保存しました。",
	},
};