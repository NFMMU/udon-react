import type { Meta, StoryObj } from "@storybook/react-vite";
import { ResizablePanel, ResizableHandle } from "./resizable";

const meta = {
  title: "Components/Resizable",
  component: ResizablePanel,
  parameters: { layout: "centered" },
} satisfies Meta<typeof ResizablePanel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="flex h-[300px] w-[600px] border rounded-lg overflow-hidden">
      <ResizablePanel defaultSize={40} className="bg-muted/50">
        左パネル
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel defaultSize={60} className="bg-muted/30">
        右パネル
      </ResizablePanel>
    </div>
  ),
};
