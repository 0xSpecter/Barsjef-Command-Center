import type { HTMLInputTypeAttribute } from "react";
import styles from "./Input.module.scss";
import { classNames, type Styling } from "~/style";

export type InputStyling = Pick<Styling, "variant" | "color" | "rounded" | "shadow" | "font">;

interface InputProps {
	value: string,
	onChange: (value: string) => void,
	placeholder?: string,
	type?: HTMLInputTypeAttribute,
	name?: string,
	disabled?: boolean,

	className?: string,
	styling?: InputStyling,
}

export default function Input({
	value,
	onChange,
	placeholder = "",
	type = "text",
	name,
	disabled,

	className = "",
	styling = {
		variant: 'border',
		color: 'default',
		rounded: 'sharp',
		shadow: 'flat',
	},
}: InputProps) {
	return (
		<div className={classNames(styles, styling, styles.container, className)}>
			<input className={styles.input}
				type={type}
				name={name}
				value={value}
				onChange={e => onChange(e.target.value)}
				placeholder={placeholder}
				disabled={disabled}
			/>
		</div>
	);
}
