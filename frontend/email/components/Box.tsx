import type { TableHTMLAttributes } from "react"
import { concat } from "./utils"
import Table from "./Table"

export default function Box({
    className,
    children,
    ...props
}: TableHTMLAttributes<HTMLTableElement>) {
    return (
        <Table className={concat("table-box", className)}
            align="center"
            {...props}
        >
            <tr>
                <td>
                    {children}
                </td>
            </tr>
        </Table>
    )
}
