import Page from "~/components/Page/Page";
import { templates } from "~/../email/templates"
import type { Route } from "./+types/send";
import styles from "./send.module.scss"
import Search, { type Item } from "~/components/Search/Search";
import { useEffect, useState, type ReactNode } from "react";
import MailDisplay from "~/components/MailDisplay/MailDisplay";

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

const templateOptions: Item[] = templates.map(temp => ({ label: temp.title, value: temp }))

export default function Send() {
    const [from, setFrom] = useState<Item | null>(null)
    const [to, setTo] = useState<Item | null>(null)
    const [template, setTemplate] = useState<Item | null>(null)
    const [mail, setMail] = useState<ReactNode | null>(null)

    useEffect(() => {
        if (template) {
            const { title, props, component: Template } = template.value
            setMail(
                <MailDisplay className={styles.mail}
                    title={title}
                    mail={<Template {...props} />}
                />
            )
        } else {
            setMail(null)
        }
    }, [template])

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
                <div className={styles.mailContainer}>
                    {mail && mail}
                </div>
            </section>
        </Page>
    )
}
