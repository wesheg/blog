import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { LoadingSpinner } from "./LoadingSpinner";

const meta = {
  title: "LoadingSpinner",
  component: LoadingSpinner,
} satisfies Meta<typeof LoadingSpinner>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
