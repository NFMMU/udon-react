import type { Meta, StoryObj } from "@storybook/react-vite";
import { InputGroup } from "./input-group";

const meta = {
  title: "Components/Input Group",
  component: InputGroup,
  parameters: { layout: "centered" },
} satisfies Meta<typeof InputGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: (
      <input
        type="text"
        placeholder="https://example.com"
        className="flex-1 bg-transparent border-none outline-none"
      />
    ),
  },
};
