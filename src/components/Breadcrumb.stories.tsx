import type { Meta, StoryObj } from "@storybook/react-vite";
import { Breadcrumb } from "./display";

const meta = {
	title: "Components/Breadcrumb",
	component: Breadcrumb,
	parameters: { layout: "centered" },
} satisfies Meta<typeof Breadcrumb>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
	args: { items: [{ label: "ホーム", href: "/" }, { label: "プロダクト" }] },
};
