import type { Meta, StoryObj } from "@storybook/react-vite";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "./accordion";

const meta = {
  title: "Components/Accordion",
  component: Accordion,
  parameters: { layout: "centered" },
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: (
      <>
        <AccordionItem value="item-1" className="w-64">
          <AccordionTrigger value="item-1">アイテム 1</AccordionTrigger>
          <AccordionContent>アイテム 1 のコンテンツです。</AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2" className="w-64">
          <AccordionTrigger value="item-2">アイテム 2</AccordionTrigger>
          <AccordionContent>アイテム 2 のコンテンツです。</AccordionContent>
        </AccordionItem>
      </>
    ),
  },
  render: ({ children }) => (
    <Accordion type="multiple" defaultValue={["item-1"]}>
      {children}
    </Accordion>
  ),
};
