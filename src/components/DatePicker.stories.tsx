import type { Meta, StoryObj } from "@storybook/react-vite";
import { DatePicker } from "./calendar";

const meta = {
  title: "Components/Date Picker",
  component: DatePicker,
  parameters: { layout: "centered" },
} satisfies Meta<typeof DatePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placeholder: "日付を選択",
  },
};
