import type { Meta, StoryObj } from "@storybook/react-vite";
import { ListItem } from "./display";

const meta = {
	title: "Components/ListItem",
	component: ListItem,
	parameters: { layout: "centered" },
} satisfies Meta<typeof ListItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
	args: { title: "項目の名前", description: "補足の説明" },
};
