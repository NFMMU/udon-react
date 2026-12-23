import type { Meta, StoryObj } from "@storybook/react-vite";
import { Table, TableCaption, TableHeader, TableBody, TableFooter, TableRow, TableHead, TableCell } from "./table";

const meta = {
  title: "Components/Table",
  component: Table,
  parameters: { layout: "centered" },
} satisfies Meta<typeof Table>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Table>
      <TableCaption>ユーザー一覧</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>名前</TableHead>
          <TableHead>役割</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>田中 太郎</TableCell>
          <TableCell>管理者</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>佐藤 花子</TableCell>
          <TableCell>ユーザー</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
};
