import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { StaticChart } from "./StaticChart";

const meta = {
  title: "StaticChart",
  component: StaticChart,
} satisfies Meta<typeof StaticChart>;

export default meta;

type Story = StoryObj<typeof meta>;

export const BarChart: Story = {
  args: {
    source: "/assets/charts/bar.json",
  },
};
