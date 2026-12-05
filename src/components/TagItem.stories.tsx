import type { Meta, StoryObj } from "storybook";
import { TagItem } from "./display";

const meta = {
	title: "Components/TagItem",
	component: TagItem,
	parameters: { layout: "centered" },
} satisfies Meta<typeof TagItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
	args: { children: "タグ" },
};
