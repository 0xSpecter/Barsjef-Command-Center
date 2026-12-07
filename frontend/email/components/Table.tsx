import type { TableHTMLAttributes } from "react"
import { concat } from "./utils"

export default function Table({
    className,
    children,
    ...props
}: TableHTMLAttributes<HTMLTableElement>) {
    return (
        <table className={concat("table-table", className)}
            role="presentation"
            cellPadding={0}
            cellSpacing={0}
            border={0}
            width="100%"
            {...props}
        >
            <tbody>
                {children}
            </tbody>
        </table>
    )
}
