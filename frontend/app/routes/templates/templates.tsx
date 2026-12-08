import Page from "~/components/Page/Page";
import type { Route } from "./+types/templates";
import styles from "./templates.module.scss"
import { templates } from "~/../email/templates"
import { renderEmail } from "~/../email/render";

export function meta({ }: Route.MetaArgs) {
    return [
        { title: "Templates" },
        { name: "description", content: "Templates" },
    ];
}

export default function Templates() {
    return (
        <Page className={styles.home}>
            <section className={styles.hero}>
                Hero goes here
            </section>
            <section className={styles.content}>
                {templates.map(({ name, component: Template }) => (
                    <iframe key={name} title={name} srcDoc={renderEmail(<Template />)} />
                ))}
            </section>
        </Page>
    )
}
