import Page from "~/components/Page/Page";
import type { Route } from "./+types/home";
import styles from "./home.module.scss"

export function meta({ }: Route.MetaArgs) {
    return [
        { title: "Home" },
        { name: "description", content: "Homepage" },
    ];
}

export default function Home() {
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
