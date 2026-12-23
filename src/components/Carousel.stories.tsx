import type { Meta, StoryObj } from "@storybook/react-vite";
import { Carousel } from "./display";

const meta = {
	title: "Components/Carousel",
	component: Carousel,
	parameters: { layout: "centered" },
} satisfies Meta<typeof Carousel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
	args: { items: [<div key="1">1</div>, <div key="2">2</div>, <div key="3">3</div>] },
};
