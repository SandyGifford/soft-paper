import "@mantine/core/styles.css";
import { MantineProvider } from "@mantine/core";
import type { Preview } from "@storybook/react-vite";
import { softPaperTheme } from "../src";

const preview: Preview = {
	decorators: [
		(Story) => (
			<MantineProvider theme={softPaperTheme}>
				<Story />
			</MantineProvider>
		),
	],
};

export default preview;
