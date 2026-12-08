import Page from "~/components/Page/Page";
import type { Route } from "./+types/send";
import styles from "./send.module.scss"
import Search, { type Item } from "~/components/Search/Search";
import { useState } from "react";

export function meta({ }: Route.MetaArgs) {
    return [
        { title: "Send" },
        { name: "description", content: "Send email" },
    ];
}

const fromOptions: Item[] = [
    { label: "sigurdrt@samfundet.no" },
    { label: "mg-barsjef@samfundet.no" },
    { label: "mg-web@samfundet.no" },
] as const

const toOptions: Item[] = [
    { label: "mg-web@samfundet.no" },
    { label: "mg-redda@samfundet.no" },
    { label: "mg-layout@samfundet.no" },
    { label: "mg-barsjef@samfundet.no" },
    { label: "løk@samfundet.no", matches: ["løk@samfundet.no", "lørdags-komitenen@samfundet.no"] },
    { label: "bragon@ntnu.stud.no" },
    { label: "jeg.er.en.random.car@gmail.com" },
] as const

const templateOptions: Item[] = [
    { label: "Bli Hvit" },
    { label: "BSF Regning" },
    { label: "Signatur" },
    { label: "Faktura" },
] as const

export default function Send() {
    const [from, setFrom] = useState<Item | null>(null)
    const [to, setTo] = useState<Item | null>(null)
    const [template, setTemplate] = useState<Item | null>(null)

    return (
        <Page className={styles.send}>
            <section className={styles.options}>
                <span> Options </span>

                <div className={styles.optionContainer}>
                    <span className={styles.optionLabel}>
                        From
                    </span>
                    <Search
                        current={from}
                        setCurrent={setFrom}
                        items={fromOptions}
                        placeholder="From"
                    />
                </div>
                <div className={styles.optionContainer}>
                    <span className={styles.optionLabel}>
                        To
                    </span>
                    <Search
                        current={to}
                        setCurrent={setTo}
                        items={toOptions}
                        placeholder="To"
                    />
                </div>
            </section>
            <section className={styles.content}>
                <div className={styles.selectTemplate}>
                    <div className={styles.optionContainer}>
                        <span className={styles.optionLabel}>
                            Template
                        </span>
                        <Search
                            current={template}
                            setCurrent={setTemplate}
                            items={templateOptions}
                            placeholder="Mail"
                        />
                    </div>
                </div>
                <div className={styles.mail}>
                    mail
                </div>
            </section>
        </Page>
    )
}
