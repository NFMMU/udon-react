import type { Meta, StoryObj } from "@storybook/react-vite";
import { TextArea } from "./forms";

const meta = {
	title: "Components/TextArea",
	component: TextArea,
	parameters: { layout: "centered" },
} satisfies Meta<typeof TextArea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
	args: { label: "説明" },
};
