import Page from "~/components/Page/Page";
import type { Route } from "./+types/templates";
import styles from "./templates.module.scss"
import { templates } from "~/../email/templates"
import MailDisplay from "~/components/MailDisplay/MailDisplay";
import Search, { type Item } from "~/components/Search/Search";
import { useState } from "react";
import Filter from "~/components/Search/Filter";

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
            <section className={styles.templates}>
                {filtered && filtered.map(({ label, value: { title, props, component: Template } }, i) => {
                    return (
                        <div className={styles.template}>
                            <MailDisplay
                                key={title}
                                title={title}
                                mail={<Template {...props} />}
                                scale={0.3}
                            />
                        </div>
                    )
                })}
            </section>
        </Page>
    )
}
