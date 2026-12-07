import type { TdHTMLAttributes } from "react"
import { concat } from "./utils"

export default function Column({
    className,
    children,
    ...props
}: TdHTMLAttributes<HTMLTableCellElement>) {
    return (
        <td className={concat("table-column", className)}
            valign="top"
            {...props}
        >
            {children}
        </td>
    )
}
