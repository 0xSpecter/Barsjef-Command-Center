import type { ReactNode } from "react"
import { concat } from "./utils"
import Table from "./Table"

interface RowProps {
    className?: string,
    children?: ReactNode,
}

export default function Row({
    className,
    children,
}: RowProps) {
    return (
        <Table className={concat("table-row", className)}>
            <tr>
                {children}
            </tr>
        </Table>
    )
}
