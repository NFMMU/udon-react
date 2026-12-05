import type { Preview } from "storybook";
import "../src/tokens.css";
import "./tailwind.css";

const preview: Preview = {
	parameters: {
		controls: {
			expanded: true,
		},
	},
};

export default preview;