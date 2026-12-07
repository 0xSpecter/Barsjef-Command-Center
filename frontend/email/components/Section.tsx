import type { TableHTMLAttributes } from "react"
import { concat } from "./utils"
import Table from "./Table"

export default function Section({
    className,
    children,
    ...props
}: TableHTMLAttributes<HTMLTableElement>) {
    return (
        <Table className={concat("table-section", className)}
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
