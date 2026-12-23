import type { Meta, StoryObj } from "@storybook/react-vite";
import { Typography } from "./typography";

const meta = {
  title: "Components/Typography",
  component: Typography,
  parameters: { layout: "centered" },
} satisfies Meta<typeof Typography>;

export default meta;
type Story = StoryObj<typeof meta>;

export const H1: Story = {
  args: { as: "h1", children: "見出し H1" },
};

export const H2: Story = {
  args: { as: "h2", children: "見出し H2" },
};

export const Paragraph: Story = {
  args: { as: "p", children: "これは段落テキストです。本文書体で表示されます。" },
};
