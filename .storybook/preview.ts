import type { Preview } from "storybook";
import "../src/tokens.css";

const preview: Preview = {
	parameters: {
		controls: {
			expanded: true,
		},
		options: {
			storySort: {
				order: ["Components"],
			},
		},
	},
};

export default preview;