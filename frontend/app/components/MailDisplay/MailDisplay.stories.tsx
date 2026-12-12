import type { Meta, StoryObj } from "@storybook/react-vite";
import MailDisplay from "./MailDisplay";
import { templates } from "~/../email/templates";

const [first] = templates;

const meta = {
	title: "Components/MailDisplay",
	component: MailDisplay,
	parameters: {
		layout: "centered",
	},
	args: {
		title: first.title,
		mail: <first.component {...first.props} />,
		width: 600,
		scale: 1,
	},
	argTypes: {
		scale: { control: { type: "range", min: 0.25, max: 2, step: 0.05 } },
	},
} satisfies Meta<typeof MailDisplay>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Thumbnail: Story = {
	args: { scale: 0.4 },
};
