import { useMemo, useState, type ReactElement, type SyntheticEvent } from "react";
import styles from "./MailDisplay.module.scss";
import { renderEmail } from "~/../email/render";

interface MailDisplayProps {
    title: string,
    mail: ReactElement,
    width?: number,
    scale?: number,
    className?: string,
}

export default function MailDisplay({
    title,
    mail,
    width = 600,
    scale = 1,
    className = "",
}: MailDisplayProps) {
    const html = useMemo(() => renderEmail(mail), [mail]);
    const [height, setHeight] = useState<number>();

    // Grow the iframe to fit the mail, so it never scrolls on its own
    const fitContent = (e: SyntheticEvent<HTMLIFrameElement>) => {
        const doc = e.currentTarget.contentDocument;
        if (doc) setHeight(doc.documentElement.scrollHeight);
    };

    // transform doesn't affect layout, so the wrapper takes the scaled size
    return (
        <div
            className={`${styles.mailDisplay} ${className}`}
            style={{
                width: width * scale,
                height: height === undefined ? undefined : height * scale,
            }}
        >
            <iframe
                className={styles.frame}
                title={title}
                srcDoc={html}
                width={width}
                height={height}
                onLoad={fitContent}
                style={{ transform: `scale(${scale})` }}
                sandbox="allow-same-origin allow-popups"
            />
        </div>
    );
}
