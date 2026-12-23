import type { Meta, StoryObj } from "@storybook/react-vite";
import { Questionnaire } from "./questionnaire";

const meta = {
  title: "Components/Questionnaire",
  component: Questionnaire,
  parameters: { layout: "centered" },
} satisfies Meta<typeof Questionnaire>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "アンケート",
    description: "ご意見をお聞かせください",
    questions: [
      { id: "name", label: "お名前", type: "text", required: true },
      { id: "email", label: "メールアドレス", type: "text", required: true },
      { id: "satisfaction", label: "満足度", type: "select", required: true, options: [
        { label: "とても満足", value: "very-satisfied" },
        { label: "満足", value: "satisfied" },
        { label: "普通", value: "neutral" },
        { label: "不満", value: "dissatisfied" },
      ]},
      { id: "feedback", label: "ご意見・ご感想", type: "textarea" },
    ],
    onSubmit: (answers) => console.log("submitted:", answers),
  },
};
