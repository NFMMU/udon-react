import type { StorybookConfig } from "storybook";
import { fileURLToPath } from "node:url";

const config: StorybookConfig = {
	stories: ["../src/**/*.stories.@(ts|tsx)"],
	addons: ["@storybook/addon-docs", "@storybook/addon-a11y"],
	framework: {
		name: "@storybook/react-vite",
		options: {},
	},
	// GitHub Pages のサブパス（/udon-react/）で配信するため、base を合わせる。
 viteFinal: async (config) => {
		config.base = "/udon-react/";
		return config;
	},
 storySorts: [{ order: ["Components"] }],
};

export default config;