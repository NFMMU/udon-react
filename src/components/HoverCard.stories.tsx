import type { Meta, StoryObj } from "@storybook/react-vite";
import { HoverCard, HoverCardTrigger, HoverCardContent, HoverCardHeader, HoverCardTitle, HoverCardDescription } from "./hover-card";

const meta = {
  title: "Components/Hover Card",
  component: HoverCard,
  parameters: { layout: "centered" },
} satisfies Meta<typeof HoverCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: (
      <>
        <HoverCardTrigger>
          <button className="rounded-md bg-muted p-4">ホバーしてください</button>
        </HoverCardTrigger>
        <HoverCardContent>
          <HoverCardHeader>
            <HoverCardTitle>タイトル</HoverCardTitle>
            <HoverCardDescription>ホバー時に表示されるカードです。</HoverCardDescription>
          </HoverCardHeader>
        </HoverCardContent>
      </>
    ),
  },
  render: ({ children }) => (
    <HoverCard open={true} onOpenChange={() => {}}>
      {children}
    </HoverCard>
  ),
};
