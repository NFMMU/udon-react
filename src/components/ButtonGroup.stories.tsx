import type { Meta, StoryObj } from "@storybook/react-vite";
import { ButtonGroup } from "./button-group";
import { Button } from "./button";

const meta = {
  title: "Components/Button Group",
  component: ButtonGroup,
  parameters: { layout: "centered" },
} satisfies Meta<typeof ButtonGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: (
      <>
        <Button variant="secondary" size="sm">保存</Button>
        <Button variant="secondary" size="sm">キャンセル</Button>
      </>
    ),
  },
  render: ({ children }) => (
    <ButtonGroup>
      {children}
    </ButtonGroup>
  ),
};
