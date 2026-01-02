import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Thumbnails } from "./Thumbnails";

const meta: Meta<typeof Thumbnails> = {
	title: "Components/Thumbnails",
	component: Thumbnails,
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
type Story = StoryObj<typeof Thumbnails>;

export const Default: Story = {
	args: {
		images: ["/thumb-1.svg", "/thumb-2.svg"],
	},
};

export const SingleImage: Story = {
	args: {
		images: ["/thumb-1.svg"],
	},
};

export const ThreeImages: Story = {
	args: {
		images: ["/thumb-1.svg", "/thumb-2.svg", "/thumb-1.svg"],
	},
};
