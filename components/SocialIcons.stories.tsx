import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SocialIcons } from "./SocialIcons";

const meta: Meta<typeof SocialIcons> = {
	title: "Components/SocialIcons",
	component: SocialIcons,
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
type Story = StoryObj<typeof SocialIcons>;

export const Default: Story = {};
