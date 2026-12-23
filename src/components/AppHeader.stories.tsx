import type { Meta, StoryObj } from "@storybook/react-vite";
import { AppHeader } from "./app-header";

const meta = {
	title: "Components/AppHeader",
	component: AppHeader,
	parameters: { layout: "fullscreen" },
} satisfies Meta<typeof AppHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
	args: {
		title: "全国もちもちうどん連盟",
		items: [
			{ label: "ホーム", href: "/", current: true },
			{ label: "加盟店一覧", href: "/shops" },
			{ label: "加盟店を登録する", href: "/shops/new" },
		],
		searchPlaceholder: "加盟店を検索",
	},
};

export const WithIcon: Story = {
	args: {
		title: "全国もちもちうどん連盟",
		icon: "う",
	},
};