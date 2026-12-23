import type { Meta, StoryObj } from "@storybook/react-vite";
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "./collapsible";

const meta = {
  title: "Components/Collapsible",
  component: Collapsible,
  parameters: { layout: "centered" },
} satisfies Meta<typeof Collapsible>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: (
      <>
        <CollapsibleTrigger>トグル</CollapsibleTrigger>
        <CollapsibleContent>折りたたみ可能なコンテンツです。</CollapsibleContent>
      </>
    ),
  },
  render: ({ children }) => (
    <Collapsible defaultOpen={true} className="w-64">
      {children}
    </Collapsible>
  ),
};
