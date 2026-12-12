import { useMemo, useState, type ComponentType, type ReactElement, type SyntheticEvent } from "react";
import styles from "./MailDisplay.module.scss";
import { renderEmail } from "~/../email/render";
import type { Props } from "../../../email/templates";

interface MailDisplayProps {
    title: string,
    props: Props,
    Mail: ComponentType<any>,

    className?: string,
}

export default function MailDisplay({
    title,
    props,
    Mail,

    className = "",
}: MailDisplayProps) {
    const html = useMemo(() => {
        const ps = Object.fromEntries(Object.entries(props).map(([key, value]) => [key, value.default]))
        return renderEmail(<Mail {...ps} />)
    }, [Mail, props]);
    const [height, setHeight] = useState<number>();

    // Grow the iframe to fit the mail, so it never scrolls on its own
    const fitContent = (e: SyntheticEvent<HTMLIFrameElement>) => {
        const doc = e.currentTarget.contentDocument;
        if (doc) setHeight(doc.documentElement.scrollHeight);
    };

    return (
        <div className={`${styles.mailDisplay} ${className}`}>
            <iframe
                className={styles.frame}
                title={title}
                srcDoc={html}
                height={height}
                onLoad={fitContent}
                sandbox="allow-same-origin allow-popups"
            />
        </div>
    );
}
