import type { Preview } from "@storybook/nextjs-vite";
import "../app/globals.css";

const preview: Preview = {
	decorators: [
		(Story) => (
			<div style={{ fontFamily: "Satoshi, sans-serif" }}>
				<link
					href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700,900&display=swap"
					rel="stylesheet"
				/>
				<Story />
			</div>
		),
	],
	parameters: {
		controls: {
			matchers: {
				color: /(background|color)$/i,
				date: /Date$/i,
			},
		},
	},
};

export default preview;
