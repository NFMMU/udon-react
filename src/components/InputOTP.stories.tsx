import type { Meta, StoryObj } from "@storybook/react-vite";
import { InputOTP } from "./input-otp";

const meta = {
  title: "Components/Input OTP",
  component: InputOTP,
  parameters: { layout: "centered" },
} satisfies Meta<typeof InputOTP>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    value: "",
    onChange: () => {},
  },
};
