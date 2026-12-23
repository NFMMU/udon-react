import type { Meta, StoryObj } from "@storybook/react-vite";
import { Card } from "./display";

const meta = {
	title: "Components/Card",
	component: Card,
	parameters: { layout: "centered" },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
	args: { title: "カードのタイトル", description: "本文がここに入ります。2行までを目安にします。" },
};
