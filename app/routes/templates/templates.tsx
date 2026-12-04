import Page from "~/components/Page/Page";
import type { Route } from "./+types/templates";
import styles from "./templates.module.scss"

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
                Content here
            </section>
        </Page>
    )
}
