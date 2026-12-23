import type { Meta, StoryObj } from "@storybook/react-vite";
import { NativeSelect } from "./native-select";

const meta = {
  title: "Components/Native Select",
  component: NativeSelect,
  parameters: { layout: "centered" },
} satisfies Meta<typeof NativeSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "都道府県",
    children: (
      <>
        <option value="">選択してください</option>
        <option value="tokyo">東京都</option>
        <option value="osaka">大阪府</option>
        <option value="kyoto">京都府</option>
      </>
    ),
  },
};
