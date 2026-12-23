import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./button";
import { Modal } from "./feedback";

const meta = {
	title: "Components/Modal",
	component: Modal,
	parameters: { layout: "centered" },
} satisfies Meta<typeof Modal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
	// 開閉を state で持つ。ボタンで開き、OK / 取消で閉じる。
	render: (args) => {
		const [open, setOpen] = React.useState(false);
		const close = () => setOpen(false);
		return (
			<>
				<Button onClick={() => setOpen(true)}>モーダルを開く</Button>
				<Modal {...args} open={open} onConfirm={close} onCancel={close} />
			</>
		);
	},
	args: {
		title: "確認",
		open: false,
		children: "この操作を続けますか？",
	},
};