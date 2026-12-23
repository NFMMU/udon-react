import type { Meta, StoryObj } from "@storybook/react-vite";
import { Field } from "./field";
import { TextField } from "./forms";

const meta = {
  title: "Components/Field",
  component: Field,
  parameters: { layout: "centered" },
} satisfies Meta<typeof Field>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "メールアドレス",
    assistiveText: "有効なメールアドレスを入力してください",
    children: <TextField placeholder="example@example.com" />,
  },
};

export const Invalid: Story = {
  args: {
    label: "メールアドレス",
    invalid: true,
    invalidText: "有効なメールアドレスを入力してください",
    children: <TextField placeholder="example@example.com" />,
  },
};
