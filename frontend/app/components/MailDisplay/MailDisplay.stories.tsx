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
        props: first.props,
        Mail: first.component,
    },
} satisfies Meta<typeof MailDisplay>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
