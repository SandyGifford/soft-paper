import {
	Accordion,
	Alert,
	AppShell,
	Avatar,
	Badge,
	Burger,
	Button,
	Card,
	Checkbox,
	Divider,
	Group,
	NavLink,
	NumberInput,
	Paper,
	Progress,
	Radio,
	Select,
	SimpleGrid,
	Slider,
	Stack,
	Switch,
	Table,
	Tabs,
	Text,
	Textarea,
	TextInput,
	Title,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

function Showcase() {
	const [opened, { toggle, close }] = useDisclosure();
	const [activePage, setActivePage] = useState("Overview");
	const pages = ["Overview", "Projects", "Activity", "Settings"];

	return (
		<AppShell
			header={{ height: 64 }}
			navbar={{ width: 220, breakpoint: "sm", collapsed: { mobile: !opened } }}
			padding="md"
		>
			<AppShell.Header>
				<Group h="100%" px="md" justify="space-between">
					<Group>
						<Burger
							opened={opened}
							onClick={toggle}
							hiddenFrom="sm"
							size="sm"
							aria-label="Toggle navigation"
						/>
						<Text fw={700}>Soft Paper</Text>
					</Group>
					<Group>
						<Badge variant="light">Preview</Badge>
						<Avatar color="blue" radius="xl">
							SP
						</Avatar>
					</Group>
				</Group>
			</AppShell.Header>

			<AppShell.Navbar p="sm">
				<Text size="xs" fw={700} c="dimmed" tt="uppercase" px="sm" py="xs">
					Navigation
				</Text>
				{pages.map((page) => (
					<NavLink
						key={page}
						component="button"
						type="button"
						label={page}
						active={activePage === page}
						onClick={() => {
							setActivePage(page);
							close();
						}}
					/>
				))}
			</AppShell.Navbar>

			<AppShell.Main>
				<Stack gap="lg" maw={1200} mx="auto">
					<Group justify="space-between" align="flex-start">
						<div>
							<Title order={1}>Component showcase</Title>
							<Text c="dimmed">A workspace for seeing the theme as it comes together.</Text>
						</div>
						<Group>
							<Button variant="default">Secondary action</Button>
							<Button>Primary action</Button>
						</Group>
					</Group>

					<Alert title="Welcome to Soft Paper" variant="light">
						Explore common components and their states in one place.
					</Alert>

					<SimpleGrid cols={{ base: 1, sm: 3 }}>
						{[
							{ label: "Active projects", value: "12", progress: 70 },
							{ label: "Tasks completed", value: "48", progress: 55 },
							{ label: "Team members", value: "8", progress: 80 },
						].map((item) => (
							<Card key={item.label} withBorder padding="lg" radius="md">
								<Text size="sm" c="dimmed">
									{item.label}
								</Text>
								<Text size="xl" fw={700} my="xs">
									{item.value}
								</Text>
								<Progress value={item.progress} />
							</Card>
						))}
					</SimpleGrid>

					<SimpleGrid cols={{ base: 1, md: 2 }} spacing="lg">
						<Paper withBorder p="lg" radius="md">
							<Stack>
								<Title order={3}>Project details</Title>
								<TextInput
									label="Project name"
									placeholder="Enter a name"
									defaultValue="Design system"
								/>
								<Textarea label="Description" placeholder="Describe this project" />
								<Group grow align="flex-start">
									<Select
										label="Status"
										data={["Planning", "In progress", "Complete"]}
										defaultValue="In progress"
									/>
									<NumberInput label="Team size" defaultValue={4} min={1} />
								</Group>
								<Text size="sm" fw={500}>
									Priority
								</Text>
								<Slider thumbLabel="Priority" defaultValue={60} label={(value) => `${value}%`} />
								<Divider my="xs" />
								<Checkbox defaultChecked label="Send updates to the team" />
								<Switch label="Enable notifications" defaultChecked />
								<Radio.Group label="Visibility" defaultValue="team">
									<Group mt="xs">
										<Radio value="team" label="Team" />
										<Radio value="private" label="Private" />
									</Group>
								</Radio.Group>
								<Group justify="flex-end">
									<Button variant="default">Cancel</Button>
									<Button>Save changes</Button>
								</Group>
							</Stack>
						</Paper>

						<Stack>
							<Paper withBorder p="lg" radius="md">
								<Tabs defaultValue="recent">
									<Tabs.List>
										<Tabs.Tab value="recent">Recent</Tabs.Tab>
										<Tabs.Tab value="all">All projects</Tabs.Tab>
									</Tabs.List>
									<Tabs.Panel value="recent" pt="md">
										<Table.ScrollContainer minWidth={350}>
											<Table highlightOnHover>
												<Table.Thead>
													<Table.Tr>
														<Table.Th>Project</Table.Th>
														<Table.Th>Status</Table.Th>
													</Table.Tr>
												</Table.Thead>
												<Table.Tbody>
													<Table.Tr>
														<Table.Td>Design system</Table.Td>
														<Table.Td>
															<Badge>Active</Badge>
														</Table.Td>
													</Table.Tr>
													<Table.Tr>
														<Table.Td>Website</Table.Td>
														<Table.Td>
															<Badge color="green">Complete</Badge>
														</Table.Td>
													</Table.Tr>
													<Table.Tr>
														<Table.Td>Research</Table.Td>
														<Table.Td>
															<Badge color="orange">Planning</Badge>
														</Table.Td>
													</Table.Tr>
												</Table.Tbody>
											</Table>
										</Table.ScrollContainer>
									</Tabs.Panel>
									<Tabs.Panel value="all" pt="md">
										<Text c="dimmed">All projects will appear here.</Text>
									</Tabs.Panel>
								</Tabs>
							</Paper>

							<Paper withBorder p="lg" radius="md">
								<Title order={3} mb="sm">
									More information
								</Title>
								<Accordion>
									<Accordion.Item value="overview">
										<Accordion.Control>Project overview</Accordion.Control>
										<Accordion.Panel>A shared space for ongoing work.</Accordion.Panel>
									</Accordion.Item>
									<Accordion.Item value="team">
										<Accordion.Control>Team activity</Accordion.Control>
										<Accordion.Panel>Recent activity from your team appears here.</Accordion.Panel>
									</Accordion.Item>
								</Accordion>
							</Paper>
						</Stack>
					</SimpleGrid>
				</Stack>
			</AppShell.Main>
		</AppShell>
	);
}

const meta = {
	title: "Showcase",
	component: Showcase,
	parameters: { layout: "fullscreen" },
} satisfies Meta<typeof Showcase>;

export default meta;
type Story = StoryObj<typeof meta>;

export const App: Story = {};
