import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Header } from "./Header";

const meta: Meta<typeof Header> = {
	title: "Components/Header",
	component: Header,
	parameters: {
		layout: "fullscreen",
		backgrounds: {
			default: "cream",
			values: [{ name: "cream", value: "#f5f2eb" }],
		},
	},
	tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Header>;

export const Default: Story = {
	decorators: [
		(Story) => (
			<div className="relative h-32 bg-[#f5f2eb]">
				<Story />
			</div>
		),
	],
};
