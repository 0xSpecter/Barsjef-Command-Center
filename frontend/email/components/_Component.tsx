import type { ReactNode } from "react"
import { concat } from "./utils"

interface Props {

    className?: string,
    children?: ReactNode,
}

export default function C({

    className,
    children,
}: Props) {
    return (
        <div className={concat("", className)}>
            {children}
        </div>
    )
}
