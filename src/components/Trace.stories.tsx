import type { Meta, StoryObj } from "@storybook/react-vite";
import { Trace } from "./trace";

const meta = {
  title: "Components/Trace",
  component: Trace,
  parameters: { layout: "centered" },
} satisfies Meta<typeof Trace>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    error: new Error("何かエラーが発生しました"),
    frames: [
      { function: "handleSubmit", file: "src/components/Form.tsx", line: 42 },
      { function: "onClick", file: "src/components/Button.tsx", line: 15 },
    ],
  },
};
