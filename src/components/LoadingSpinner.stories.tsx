import type { Meta, StoryObj } from "@storybook/react-vite";
import { LoadingSpinner } from "./feedback";

const meta = {
	title: "Components/LoadingSpinner",
	component: LoadingSpinner,
	parameters: { layout: "centered" },
} satisfies Meta<typeof LoadingSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
	args: {},
};
