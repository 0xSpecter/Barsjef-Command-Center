import Page from "~/components/Page/Page";
import type { Route } from "./+types/templates";
import styles from "./templates.module.scss"
import { templates } from "~/../email/templates"
import MailDisplay from "~/components/MailDisplay/MailDisplay";
import { useState } from "react";
import Filter, { type Item } from "~/components/Search/Filter";
import { href, Link } from "react-router";

export function meta({ }: Route.MetaArgs) {
    return [
        { title: "Templates" },
        { name: "description", content: "Templates" },
    ];
}

const searches: Item[] = templates.map(temp => ({ label: temp.title, value: temp }))

export default function Templates() {
    const [search, setSearch] = useState<string>("")
    const [filtered, setFiltered] = useState<Item[] | null>(searches)
    return (
        <Page className={styles.container}>
            <section className={styles.bar}>
                <span> UwU </span>
                <Filter
                    search={search}
                    setSearch={setSearch}
                    filtered={filtered}
                    setFiltered={setFiltered}
                    items={searches}
                />
                <span> OwO </span>
            </section>
            <ul className={styles.templates}>
                {filtered && filtered.map(({ label, value: { slug, title, props, component: Template } }, i) => {
                    return (
                        <li key={`${label}-${i}`}>
                            <Link className={styles.template} to={href("/templates/:slug", { slug })}>
                                <MailDisplay
                                    className={styles.mail}
                                    key={title}
                                    title={title}
                                    props={props}
                                    Mail={Template}
                                />
                                <span className={styles.mailTitle}>
                                    {title}
                                </span>
                            </Link>
                        </li>
                    )
                })}
            </ul>
        </Page>
    )
}
