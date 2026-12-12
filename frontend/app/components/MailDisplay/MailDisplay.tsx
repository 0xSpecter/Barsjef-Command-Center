import { useMemo, useState, type ReactElement, type SyntheticEvent } from "react";
import styles from "./MailDisplay.module.scss";
import { renderEmail } from "~/../email/render";

interface MailDisplayProps {
    title: string,
    mail: ReactElement,
    className?: string,
}

export default function MailDisplay({
    title,
    mail,
    className = "",
}: MailDisplayProps) {
    const html = useMemo(() => renderEmail(mail), [mail]);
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
