import { Button, Group, Stack, Text } from "@mantine/core";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
	title: "Components/Button",
	component: Button,
	args: {
		children: "Button",
	},
	argTypes: {
		children: { control: "text" },
		variant: {
			control: "select",
			options: ["filled", "light", "outline", "subtle", "transparent", "default"],
		},
		size: { control: "select", options: ["xs", "sm", "md", "lg", "xl"] },
		color: { control: "text" },
	},
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Variants: Story = {
	render: () => (
		<Stack>
			<Group>
				<Button variant="filled">Filled</Button>
				<Button variant="light">Light</Button>
				<Button variant="outline">Outline</Button>
				<Button variant="subtle">Subtle</Button>
				<Button variant="transparent">Transparent</Button>
			</Group>
			<Group>
				<Button size="xs">Extra small</Button>
				<Button size="sm">Small</Button>
				<Button size="md">Medium</Button>
				<Button size="lg">Large</Button>
			</Group>
			<Group>
				<Button disabled>Disabled</Button>
				<Button loading>Loading</Button>
				<Text size="sm" c="dimmed">
					Disabled and loading states
				</Text>
			</Group>
		</Stack>
	),
};
