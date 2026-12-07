import type { ReactNode } from "react";

interface MailProps {
    title: string,
    lang?: string,
    children?: ReactNode,
}

export default function Mail({
    title,
    lang = "nb",
    children,
}: MailProps) {
    return (
        <html lang={lang}>
            <head>
                <meta charSet="UTF-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <meta name="x-apple-disable-message-reformatting" />
                <meta name="format-detection" content="telephone=no, date=no, address=no, email=no" />
                <meta name="color-scheme" content="light" />
                <meta name="supported-color-schemes" content="light" />

                <title>{title}</title>
            </head>
            <body className="body">
                {children}
            </body>
        </html>
    )
}
