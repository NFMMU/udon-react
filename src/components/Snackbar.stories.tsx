import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./button";
import { Snackbar } from "./feedback";

const meta = {
	title: "Components/Snackbar",
	component: Snackbar,
	parameters: { layout: "centered" },
} satisfies Meta<typeof Snackbar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
	// show ボタンで右下に表示する。
	render: (args) => {
		const [show, setShow] = React.useState(false);
		return (
			<>
				<Button onClick={() => setShow(true)}>show</Button>
				{show ? (
					<div className="fixed right-4 bottom-4 z-[120]">
						<Snackbar {...args} />
					</div>
				) : null}
			</>
		);
	},
	args: {
		children: "保存しました。",
	},
};