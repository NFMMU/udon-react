import type { Meta, StoryObj } from "storybook";
import { Modal } from "./feedback";

const meta = {
	title: "Components/Modal",
	component: Modal,
	parameters: { layout: "centered" },
} satisfies Meta<typeof Modal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
	args: { open: true, title: "確認", children: "この操作を続けますか？" },
};
