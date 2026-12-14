import { useState, type ComponentProps } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import Input, { type InputStyling } from "./Input";
import { getStylingArgTypes } from "~/stories/styling";

type InputArgs = ComponentProps<typeof Input> & InputStyling;

const meta = {
	title: "Components/Input",
	component: Input,
	parameters: {
		layout: "centered",
	},
	args: {
		value: "",
		onChange: () => {},
		placeholder: "Type something...",
		variant: "border",
		color: "default",
		rounded: "sharp",
		shadow: "flat",
		font: "mono",
	},
	argTypes: getStylingArgTypes("variant", "color", "rounded", "shadow", "font"),
	render: ({ variant, color, rounded, shadow, font, value: initial, onChange: _, ...props }) => {
		const [value, setValue] = useState(initial);
		const styling: InputStyling = { variant, color, rounded, shadow, font };
		return <Input {...props} value={value} onChange={setValue} styling={styling} />;
	},
} satisfies Meta<InputArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Disabled: Story = {
	args: {
		value: "Can't touch this",
		disabled: true,
	},
};
