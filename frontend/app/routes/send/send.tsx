import Page from "~/components/Page/Page";
import { templates, type Props } from "~/../email/templates"
import type { Route } from "./+types/send";
import styles from "./send.module.scss"
import Search, { type Item } from "~/components/Search/Search";
import { useEffect, useState, type ComponentType } from "react";
import MailDisplay from "~/components/MailDisplay/MailDisplay";
import Input from "~/components/Input/Input";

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

    const [Mail, setMail] = useState<ComponentType<any> | null>(null)
    const [title, setTitle] = useState<string>("")
    const [props, setProps] = useState<Props>({})

    useEffect(() => {
        if (!template) return
        const { title, props, component: Template } = template.value

        setTitle(title)
        setProps(props)
        setMail(() => Template)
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
                {props && Object.entries(props).map(([key, { label, value, placeholder }], i) => {
                    return (
                        <div className={styles.optionContainer}
                            key={`${key}-${i}`}
                        >
                            <span className={styles.optionLabel}>
                                {label}
                            </span>
                            <Input
                                value={value}
                                placeholder={placeholder}
                                onChange={value => setProps(p => ({
                                    ...p,
                                    [key]: { ...p[key], value },
                                }))}
                            />
                        </div>
                    )
                })
                }
                <div className={styles.sendActions}>
                    <button className={styles.sendButton}>
                        SEND
                    </button>
                    <button className={styles.otherButton}>
                        X
                    </button>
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
                    {Mail && props && title &&
                        <MailDisplay className={styles.mail}
                            title={title}
                            props={props}
                            Mail={Mail}
                        />
                    }
                </div>
            </section>
        </Page>
    )
}
