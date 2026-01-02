import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ScrollIndicator } from "./ScrollIndicator";

const meta: Meta<typeof ScrollIndicator> = {
	title: "Components/ScrollIndicator",
	component: ScrollIndicator,
	parameters: {
		layout: "centered",
		backgrounds: {
			default: "cream",
			values: [{ name: "cream", value: "#f5f2eb" }],
		},
	},
	tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof ScrollIndicator>;

export const Default: Story = {};
