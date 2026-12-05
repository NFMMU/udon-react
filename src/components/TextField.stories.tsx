import type { Meta, StoryObj } from "storybook";
import { TextField } from "./forms";

const meta = {
	title: "Components/TextField",
	component: TextField,
	parameters: { layout: "centered" },
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
	args: { label: "タイトル" },
};
