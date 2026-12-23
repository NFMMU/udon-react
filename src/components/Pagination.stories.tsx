import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Pagination } from "./nav";

const meta = {
	title: "Components/Pagination",
	component: Pagination,
	parameters: { layout: "centered" },
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
	// ページを state で持つことで、クリックで移動する。
	render: (args) => {
		const [page, setPage] = React.useState(args.page);
		return <Pagination {...args} page={page} onChange={setPage} />;
	},
	args: {
		page: 1,
		totalPages: 5,
	},
};