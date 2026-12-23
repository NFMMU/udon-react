import type { Meta, StoryObj } from "@storybook/react-vite";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./tabs";

const meta = {
  title: "Components/Tabs",
  component: Tabs,
  parameters: { layout: "centered" },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: (
      <>
        <TabsList>
          <TabsTrigger value="tab-1">タブ 1</TabsTrigger>
          <TabsTrigger value="tab-2">タブ 2</TabsTrigger>
          <TabsTrigger value="tab-3">タブ 3</TabsTrigger>
        </TabsList>
        <TabsContent value="tab-1">タブ 1 のコンテンツ</TabsContent>
        <TabsContent value="tab-2">タブ 2 のコンテンツ</TabsContent>
        <TabsContent value="tab-3">タブ 3 のコンテンツ</TabsContent>
      </>
    ),
  },
  render: ({ children }) => (
    <Tabs defaultValue="tab-1" className="w-[300px]">
      {children}
    </Tabs>
  ),
};
