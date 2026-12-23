import type { Meta, StoryObj } from "@storybook/react-vite";
import { Combobox } from "./combobox";

const meta = {
  title: "Components/Combobox",
  component: Combobox,
  parameters: { layout: "centered" },
} satisfies Meta<typeof Combobox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    items: [
      { value: "react", label: "React" },
      { value: "vue", label: "Vue" },
      { value: "svelte", label: "Svelte" },
      { value: "angular", label: "Angular" },
    ],
    onValueChange: (value) => console.log("selected:", value),
  },
};
