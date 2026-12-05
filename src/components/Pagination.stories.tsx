import type { Meta, StoryObj } from "storybook";
import { Pagination } from "./nav";

const meta = {
	title: "Components/Pagination",
	component: Pagination,
	parameters: { layout: "centered" },
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
	args: { page: 1, totalPages: 5 },
};
