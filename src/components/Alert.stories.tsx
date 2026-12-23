import type { Meta, StoryObj } from "@storybook/react-vite";
import { Alert } from "./alert";

const meta = {
	title: "Components/Alert",
	component: Alert,
	parameters: { layout: "centered" },
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	args: {
		title: "タイトル",
		description: "説明文がここに入ります。",
	},
};

export const Destructive: Story = {
	args: {
		variant: "destructive",
		title: "エラー",
		description: "処理に失敗しました。やり直してください。",
	},
};

export const Info: Story = {
	args: {
		variant: "info",
		title: "お知らせ",
		description: "新しいバージョンがリリースされました。",
	},
};

export const Success: Story = {
	args: {
		variant: "success",
		title: "完了",
		description: "保存が完了しました。",
	},
};
