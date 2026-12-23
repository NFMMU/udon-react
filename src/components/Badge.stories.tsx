import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "./badge";

const meta = {
	title: "Components/Badge",
	component: Badge,
	parameters: { layout: "centered" },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	args: { children: "既定" },
};

export const Secondary: Story = {
	args: { variant: "secondary", children: "セカンダリー" },
};

export const Destructive: Story = {
	args: { variant: "destructive", children: "削除" },
};

export const Outline: Story = {
	args: { variant: "outline", children: "アウトライン" },
};

export const Success: Story = {
	args: { variant: "success", children: "成功" },
};

export const Info: Story = {
	args: { variant: "info", children: "情報" },
};

export const All: Story = {
	render: () => (
		<div className="flex items-center gap-2">
			<Badge>既定</Badge>
			<Badge variant="secondary">セカンダリー</Badge>
			<Badge variant="outline">アウトライン</Badge>
			<Badge variant="destructive">削除</Badge>
			<Badge variant="success">成功</Badge>
			<Badge variant="info">情報</Badge>
		</div>
	),
};
