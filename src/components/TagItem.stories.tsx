import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { TagItem } from "./display";

const meta = {
	title: "Components/TagItem",
	component: TagItem,
	parameters: { layout: "centered" },
} satisfies Meta<typeof TagItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
	// 削除を state で持つことで、× で消える。
	render: (args) => {
		const [removed, setRemoved] = React.useState(false);
		if (removed) return <span className="text-sm text-muted-foreground">削除しました</span>;
		return <TagItem {...args} onRemove={() => setRemoved(true)} />;
	},
	args: {
		children: "タグ",
	},
};