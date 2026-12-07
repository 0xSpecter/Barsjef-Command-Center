import type { ReactNode } from "react"
import { concat } from "./utils"

interface LinkProps {
    href: string,

    className?: string,
    children?: ReactNode,
}

export default function Link({
    href,

    className,
    children,
}: LinkProps) {
    return (
        <a className={concat("link-anchor", className)}
            href={href}
            target="_blank"
        >
            {children}
        </a>
    )
}
